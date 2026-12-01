import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { PrismaService } from '@/common/prisma/prisma.service';
import { AuditService } from '@/modules/audit/audit.service';
import { MailService } from '@/modules/mail/mail.service';
import { SuperAdminLoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh.dto';
import { RequestEmailChangeOtpDto, VerifyEmailChangeOtpDto } from './dto/change-email.dto';
import {
  RequestPasswordResetOtpDto,
  VerifyPasswordResetOtpDto,
  ResetPasswordDto,
} from './dto/forgot-password.dto';
import { JwtPlatformPayload, PlatformRole } from '@webin10/shared-types';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly auditService: AuditService,
    private readonly mailService: MailService,
  ) {}

  async loginSuperAdmin(dto: SuperAdminLoginDto, ip?: string, userAgent?: string) {
    const admin = await this.prisma.platformAdmin.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
    });

    if (!admin) {
      throw new UnauthorizedException('Invalid platform credentials');
    }

    if (!admin.isActive) {
      throw new UnauthorizedException('Platform administrator account is suspended');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, admin.passwordHash);
    if (!isPasswordValid) {
      // Record failed login audit
      await this.auditService.log({
        actorId: admin.id,
        actorType: 'PLATFORM_ADMIN',
        action: 'auth.login_failed',
        entity: 'platform_admins',
        entityId: admin.id,
        details: { reason: 'invalid_password' },
        ipAddress: ip,
      });
      throw new UnauthorizedException('Invalid platform credentials');
    }

    // MFA Check if enabled
    if (admin.mfaEnabled && !dto.mfaCode) {
      return {
        mfaRequired: true,
        message: 'Two-factor authentication code required',
      };
    }

    // Generate tokens
    const tokens = await this.generatePlatformTokens({
      sub: admin.id,
      email: admin.email,
      role: admin.role as PlatformRole,
      isPlatformAdmin: true,
    });

    // Hash refresh token and persist in session
    const tokenHash = this.hashToken(tokens.refreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await this.prisma.platformSession.create({
      data: {
        adminId: admin.id,
        tokenHash,
        ipAddress: ip,
        userAgent,
        expiresAt,
      },
    });

    // Record successful login audit
    await this.auditService.log({
      actorId: admin.id,
      actorType: 'PLATFORM_ADMIN',
      action: 'auth.login_success',
      entity: 'platform_admins',
      entityId: admin.id,
      ipAddress: ip,
    });

    return {
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
        mfaEnabled: admin.mfaEnabled,
      },
      tokens,
    };
  }

  async refreshPlatformToken(dto: RefreshTokenDto, ip?: string, userAgent?: string) {
    let payload: JwtPlatformPayload;
    try {
      payload = this.jwtService.verify(dto.refreshToken, {
        secret:
          this.configService.get<string>('JWT_REFRESH_SECRET') ||
          'super-secret-refresh-key-replace-in-production-min-32-chars',
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    if (!payload.isPlatformAdmin || !payload.sub) {
      throw new UnauthorizedException('Invalid token payload');
    }

    const tokenHash = this.hashToken(dto.refreshToken);

    // Verify session exists
    const session = await this.prisma.platformSession.findFirst({
      where: {
        adminId: payload.sub,
        tokenHash,
        expiresAt: { gt: new Date() },
      },
      include: { admin: true },
    });

    if (!session || !session.admin || !session.admin.isActive) {
      // Possible token reuse or revoked session! Revoke all sessions for security
      if (payload.sub) {
        await this.prisma.platformSession.deleteMany({
          where: { adminId: payload.sub },
        });
      }
      throw new UnauthorizedException('Session expired or revoked. Please login again.');
    }

    // Refresh Token Rotation: Delete old session and create a new one
    await this.prisma.platformSession.delete({
      where: { id: session.id },
    });

    const newTokens = await this.generatePlatformTokens({
      sub: session.admin.id,
      email: session.admin.email,
      role: session.admin.role as PlatformRole,
      isPlatformAdmin: true,
    });

    const newTokenHash = this.hashToken(newTokens.refreshToken);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.platformSession.create({
      data: {
        adminId: session.admin.id,
        tokenHash: newTokenHash,
        ipAddress: ip,
        userAgent,
        expiresAt,
      },
    });

    return newTokens;
  }

  async logoutPlatform(adminId: string, refreshToken?: string) {
    if (refreshToken) {
      const tokenHash = this.hashToken(refreshToken);
      await this.prisma.platformSession.deleteMany({
        where: { adminId, tokenHash },
      });
    } else {
      // Logout all sessions
      await this.prisma.platformSession.deleteMany({
        where: { adminId },
      });
    }

    await this.auditService.log({
      actorId: adminId,
      actorType: 'PLATFORM_ADMIN',
      action: 'auth.logout',
      entity: 'platform_admins',
      entityId: adminId,
    });

    return { message: 'Logged out successfully' };
  }

  async getPlatformProfile(adminId: string) {
    const admin = await this.prisma.platformAdmin.findUnique({
      where: { id: adminId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatarUrl: true,
        mfaEnabled: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!admin) {
      throw new UnauthorizedException('Administrator not found');
    }

    return admin;
  }

  async updateProfile(adminId: string, dto: { name: string; avatarUrl?: string }, ip?: string) {
    const updated = await this.prisma.platformAdmin.update({
      where: { id: adminId },
      data: {
        name: dto.name,
        ...(dto.avatarUrl !== undefined ? { avatarUrl: dto.avatarUrl } : {}),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatarUrl: true,
        mfaEnabled: true,
        updatedAt: true,
      },
    });

    await this.auditService.log({
      actorId: adminId,
      actorType: 'PLATFORM_ADMIN',
      action: 'profile.update',
      entity: 'platform_admins',
      entityId: adminId,
      details: { newName: dto.name, avatarUrl: dto.avatarUrl },
      ipAddress: ip,
    });

    return updated;
  }

  async changePassword(adminId: string, dto: { currentPassword: string; newPassword: string }, ip?: string) {
    const admin = await this.prisma.platformAdmin.findUnique({ where: { id: adminId } });
    if (!admin) {
      throw new UnauthorizedException('Administrator not found');
    }

    const isValid = await bcrypt.compare(dto.currentPassword, admin.passwordHash);
    if (!isValid) {
      throw new BadRequestException('Current password does not match');
    }

    const newHash = await bcrypt.hash(dto.newPassword, 12);
    await this.prisma.platformAdmin.update({
      where: { id: adminId },
      data: { passwordHash: newHash },
    });

    // Revoke all other active sessions for this admin (force re-login on other devices)
    await this.prisma.platformSession.deleteMany({
      where: { adminId },
    });

    await this.auditService.log({
      actorId: adminId,
      actorType: 'PLATFORM_ADMIN',
      action: 'profile.password_change',
      entity: 'platform_admins',
      entityId: adminId,
      ipAddress: ip,
    });

    return { message: 'Password changed successfully. Please login again with your new credentials.' };
  }

  async getSessions(adminId: string) {
    return this.prisma.platformSession.findMany({
      where: {
        adminId,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        ipAddress: true,
        userAgent: true,
        createdAt: true,
        expiresAt: true,
      },
    });
  }

  async revokeSession(adminId: string, sessionId: string) {
    await this.prisma.platformSession.deleteMany({
      where: { id: sessionId, adminId },
    });
    return { message: 'Session revoked successfully' };
  }

  /**
   * Request an OTP verification code to change Super Admin email
   */
  async requestEmailChangeOtp(adminId: string, dto: RequestEmailChangeOtpDto, ip?: string) {
    const admin = await this.prisma.platformAdmin.findUnique({ where: { id: adminId } });
    if (!admin) {
      throw new UnauthorizedException('Administrator not found');
    }

    const currentEmail = admin.email.toLowerCase().trim();
    const newEmail = dto.newEmail.toLowerCase().trim();

    if (currentEmail === newEmail) {
      throw new BadRequestException('New email cannot be identical to your current email address.');
    }

    // Check if new email is already registered to another platform admin
    const existingAdmin = await this.prisma.platformAdmin.findUnique({
      where: { email: newEmail },
    });
    if (existingAdmin && existingAdmin.id !== adminId) {
      throw new BadRequestException('This email address is already in use by another platform administrator.');
    }

    // Rate-limit check (cannot request faster than every 45 seconds)
    const existingOtpSetting = await this.prisma.systemSetting.findUnique({
      where: { key: `email_otp_${adminId}` },
    });

    if (existingOtpSetting && existingOtpSetting.value) {
      const prev = existingOtpSetting.value as any;
      const elapsed = Date.now() - (prev.createdAt || 0);
      if (elapsed < 45 * 1000) {
        const waitSec = Math.ceil((45 * 1000 - elapsed) / 1000);
        throw new BadRequestException(`Please wait ${waitSec} seconds before requesting another verification code.`);
      }
    }

    // Generate 6-digit cryptographically secure numeric OTP
    const otp = Math.floor(100000 + crypto.randomInt(900000)).toString();
    const otpHash = this.hashToken(otp);
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Store in SystemSetting
    await this.prisma.systemSetting.upsert({
      where: { key: `email_otp_${adminId}` },
      create: {
        group: 'email_verification',
        key: `email_otp_${adminId}`,
        value: {
          adminId,
          currentEmail,
          newEmail,
          otpHash,
          expiresAt,
          createdAt: Date.now(),
          attempts: 0,
        },
        isPublic: false,
      },
      update: {
        value: {
          adminId,
          currentEmail,
          newEmail,
          otpHash,
          expiresAt,
          createdAt: Date.now(),
          attempts: 0,
        },
      },
    });

    // Send verification email via MailService (Real Production SMTP)
    const mailResult = await this.mailService.sendMail({
      to: newEmail,
      subject: `🔐 Webin10 Security: Verification Code ${otp} to update your Admin Email`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 540px; margin: 0 auto; padding: 32px 24px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="display: inline-block; width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%); line-height: 44px; color: #0f172a; font-weight: 900; font-size: 22px;">W</div>
            <h2 style="font-size: 20px; font-weight: 800; color: #0f172a; margin: 12px 0 4px 0;">Verify Your New Email Address</h2>
            <p style="font-size: 13px; color: #64748b; margin: 0;">Webin10 Super Administrator Security</p>
          </div>
          <p style="font-size: 14px; color: #334155; line-height: 1.6;">Hello <strong>${admin.name || 'Administrator'}</strong>,</p>
          <p style="font-size: 14px; color: #334155; line-height: 1.6;">You have requested to change your platform administrator email address from <strong>${currentEmail}</strong> to <strong>${newEmail}</strong>.</p>
          <p style="font-size: 14px; color: #334155; line-height: 1.6;">Please enter the 6-digit verification code below to authorize this update:</p>
          <div style="text-align: center; margin: 28px 0;">
            <span style="display: inline-block; font-size: 32px; font-weight: 900; letter-spacing: 6px; color: #0f172a; background: #f1f5f9; padding: 14px 28px; border-radius: 12px; border: 2px dashed #cbd5e1; font-family: monospace;">${otp}</span>
          </div>
          <p style="font-size: 13px; color: #64748b; line-height: 1.6;">This code is valid for <strong>10 minutes</strong>. If you did not make this request, please ignore this email and verify your account security immediately.</p>
          <hr style="border: none; border-top: 1px solid #f1f5f9; margin: 24px 0;" />
          <p style="font-size: 11px; color: #94a3b8; text-align: center; margin: 0;">© 2026 Webin10 Platform OS. All rights reserved.</p>
        </div>
      `,
      text: `Your Webin10 email change verification code is: ${otp}. Valid for 10 minutes.`,
    });

    if (!mailResult.success) {
      this.logger.error(`[Email Verification Failed] Could not dispatch OTP email to ${newEmail}: ${mailResult.message}`);
      throw new BadRequestException(
        `Failed to send verification code to ${newEmail}: ${mailResult.message}. Please verify your email address and ensure SMTP is configured.`
      );
    }

    this.logger.log(`[Email Change OTP Dispatched] 6-digit code sent to '${newEmail}'. MessageId: ${mailResult.messageId}`);

    await this.auditService.log({
      actorId: adminId,
      actorType: 'PLATFORM_ADMIN',
      action: 'profile.email_change_requested',
      entity: 'platform_admins',
      entityId: adminId,
      details: { currentEmail, newEmail, messageId: mailResult.messageId },
      ipAddress: ip,
    });

    return {
      success: true,
      message: `A 6-digit verification code has been dispatched to ${newEmail}. Please check your inbox.`,
      expiresIn: 600,
    };
  }

  /**
   * Verify the 6-digit OTP and update the Super Admin email address
   */
  async verifyEmailChangeOtp(adminId: string, dto: VerifyEmailChangeOtpDto, ip?: string) {
    const admin = await this.prisma.platformAdmin.findUnique({ where: { id: adminId } });
    if (!admin) {
      throw new UnauthorizedException('Administrator not found');
    }

    const key = `email_otp_${adminId}`;
    const setting = await this.prisma.systemSetting.findUnique({ where: { key } });
    if (!setting || !setting.value) {
      throw new BadRequestException('No pending email change request found or code expired. Please request a new code.');
    }

    const data = setting.value as any;

    // Check expiry
    if (Date.now() > Number(data.expiresAt)) {
      await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});
      throw new BadRequestException('Verification code has expired. Please request a new code.');
    }

    // Check attempts limit
    if ((data.attempts || 0) >= 5) {
      await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});
      throw new BadRequestException('Too many incorrect verification attempts. Please request a new code.');
    }

    // Check email match
    if (data.newEmail.toLowerCase().trim() !== dto.newEmail.toLowerCase().trim()) {
      throw new BadRequestException('Email address does not match the pending verification request.');
    }

    // Check OTP hash match
    const incomingHash = this.hashToken(dto.otp.trim());
    if (incomingHash !== data.otpHash) {
      const newAttempts = (data.attempts || 0) + 1;
      await this.prisma.systemSetting.update({
        where: { key },
        data: { value: { ...data, attempts: newAttempts } },
      });
      const remaining = 5 - newAttempts;
      throw new BadRequestException(
        `Invalid verification code. ${remaining > 0 ? `${remaining} attempts remaining.` : 'Code invalidated.'}`
      );
    }

    // OTP verified! Re-check if newEmail is still available
    const targetEmail = data.newEmail.toLowerCase().trim();
    const conflict = await this.prisma.platformAdmin.findUnique({
      where: { email: targetEmail },
    });
    if (conflict && conflict.id !== adminId) {
      throw new BadRequestException('This email address was recently claimed by another administrator.');
    }

    // Clean up OTP setting
    await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});

    // Update PlatformAdmin email
    const updated = await this.prisma.platformAdmin.update({
      where: { id: adminId },
      data: { email: targetEmail },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        avatarUrl: true,
        mfaEnabled: true,
        updatedAt: true,
      },
    });

    // Also update matching User record if one exists
    await this.prisma.user.updateMany({
      where: { email: data.currentEmail.toLowerCase().trim() },
      data: { email: targetEmail },
    });

    // Issue refreshed platform tokens containing the new email in JWT payload
    const tokens = await this.generatePlatformTokens({
      sub: updated.id,
      email: updated.email,
      role: updated.role as PlatformRole,
      isPlatformAdmin: true,
    });

    // Log security audit trail
    await this.auditService.log({
      actorId: adminId,
      actorType: 'PLATFORM_ADMIN',
      action: 'profile.email_change_completed',
      entity: 'platform_admins',
      entityId: adminId,
      details: { oldEmail: data.currentEmail, newEmail: updated.email },
      ipAddress: ip,
    });

    return {
      success: true,
      message: 'Email address verified and updated successfully!',
      newEmail: updated.email,
      admin: updated,
      tokens,
    };
  }

  /**
   * Step 1: Send a 6-digit password reset OTP to the Super Admin's registered email
   */
  async requestPasswordResetOtp(dto: RequestPasswordResetOtpDto, ip?: string) {
    const email = dto.email.toLowerCase().trim();
    const admin = await this.prisma.platformAdmin.findUnique({
      where: { email },
    });

    if (!admin || !admin.isActive) {
      throw new BadRequestException('No active Super Admin account found with this email address.');
    }

    const key = `password_reset_${admin.id}`;
    const existingSetting = await this.prisma.systemSetting.findUnique({ where: { key } });

    if (existingSetting && existingSetting.value) {
      const prev = existingSetting.value as any;
      const elapsed = Date.now() - (prev.createdAt || 0);
      if (elapsed < 45 * 1000) {
        const waitSec = Math.ceil((45 * 1000 - elapsed) / 1000);
        throw new BadRequestException(`Please wait ${waitSec} seconds before requesting another OTP.`);
      }
    }

    const otp = Math.floor(100000 + crypto.randomInt(900000)).toString();
    const otpHash = this.hashToken(otp);
    const expiresAt = Date.now() + 10 * 60 * 1000;

    await this.prisma.systemSetting.upsert({
      where: { key },
      create: {
        group: 'password_reset',
        key,
        value: {
          adminId: admin.id,
          email,
          otpHash,
          expiresAt,
          createdAt: Date.now(),
          attempts: 0,
          verified: false,
          resetTokenHash: null,
          resetTokenExpiresAt: null,
        },
        isPublic: false,
      },
      update: {
        value: {
          adminId: admin.id,
          email,
          otpHash,
          expiresAt,
          createdAt: Date.now(),
          attempts: 0,
          verified: false,
          resetTokenHash: null,
          resetTokenExpiresAt: null,
        },
      },
    });

    const mailResult = await this.mailService.sendMail({
      to: email,
      subject: 'Webin10 Super Admin: Password Reset Verification Code',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 540px; margin: 0 auto; padding: 32px 24px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="display: inline-block; width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%); line-height: 44px; color: #0f172a; font-weight: 900; font-size: 22px;">W</div>
            <h2 style="font-size: 20px; font-weight: 800; color: #0f172a; margin: 12px 0 4px 0;">Reset Your Super Admin Password</h2>
            <p style="font-size: 13px; color: #64748b; margin: 0;">Webin10 Platform Control Center</p>
          </div>
          <p style="font-size: 14px; color: #334155; line-height: 1.6;">Hello <strong>${admin.name || 'Super Admin'}</strong>,</p>
          <p style="font-size: 14px; color: #334155; line-height: 1.6;">We received a request to reset the password for your Super Admin account (<strong>${email}</strong>). Enter this 6-digit verification code to proceed:</p>
          <div style="text-align: center; margin: 28px 0;">
            <span style="display: inline-block; font-size: 32px; font-weight: 900; letter-spacing: 6px; color: #0f172a; background: #f1f5f9; padding: 14px 28px; border-radius: 12px; border: 2px dashed #cbd5e1; font-family: monospace;">${otp}</span>
          </div>
          <p style="font-size: 13px; color: #64748b; line-height: 1.6;">This OTP is valid for <strong>10 minutes</strong>. If you did not request a password reset, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #f1f5f9; margin: 24px 0;" />
          <p style="font-size: 11px; color: #94a3b8; text-align: center; margin: 0;">© 2026 Webin10 Platform OS. All rights reserved.</p>
        </div>
      `,
      text: `Your Webin10 Super Admin password reset OTP is: ${otp}. It is valid for 10 minutes.`,
    });

    if (!mailResult.success) {
      await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});
      this.logger.error(`[Password Reset OTP Failed] Could not send OTP to ${email}: ${mailResult.message}`);
      throw new BadRequestException(
        `Failed to send OTP email: ${mailResult.message}. Please ensure SMTP settings are configured.`,
      );
    }

    await this.auditService.log({
      actorId: admin.id,
      actorType: 'PLATFORM_ADMIN',
      action: 'auth.password_reset_requested',
      entity: 'platform_admins',
      entityId: admin.id,
      details: { email, messageId: mailResult.messageId },
      ipAddress: ip,
    });

    return {
      success: true,
      message: `A 6-digit verification OTP has been sent to ${email}.`,
      expiresIn: 600,
    };
  }

  private async getPendingResetContext(rawEmail: string) {
    const email = rawEmail.toLowerCase().trim();
    const admin = await this.prisma.platformAdmin.findUnique({ where: { email } });

    if (!admin || !admin.isActive) {
      throw new BadRequestException('Invalid verification or password reset request.');
    }

    const key = `password_reset_${admin.id}`;
    const setting = await this.prisma.systemSetting.findUnique({ where: { key } });
    if (!setting || !setting.value) {
      throw new BadRequestException('No pending password reset request found. Please request a new OTP.');
    }

    return { email, admin, key, data: setting.value as Record<string, any> };
  }

  /**
   * Step 2: Verify the 6-digit password reset OTP and issue a short-lived single-use reset token
   */
  async verifyPasswordResetOtp(dto: VerifyPasswordResetOtpDto, ip?: string) {
    const { email, admin, key, data } = await this.getPendingResetContext(dto.email);

    if (!data.otpHash || Date.now() > Number(data.expiresAt)) {
      await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});
      throw new BadRequestException('OTP has expired. Please request a new OTP.');
    }

    if ((data.attempts || 0) >= 5) {
      await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});
      throw new BadRequestException('Too many incorrect OTP attempts. Please request a new OTP.');
    }

    if (this.hashToken(dto.otp.trim()) !== data.otpHash) {
      const newAttempts = (data.attempts || 0) + 1;
      await this.prisma.systemSetting.update({
        where: { key },
        data: { value: { ...data, attempts: newAttempts } },
      });
      const remaining = 5 - newAttempts;
      throw new BadRequestException(
        `Invalid OTP code. ${remaining > 0 ? `${remaining} attempts remaining.` : 'OTP invalidated, please request a new one.'}`,
      );
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenHash = this.hashToken(resetToken);
    const resetTokenExpiresAt = Date.now() + 10 * 60 * 1000;

    await this.prisma.systemSetting.update({
      where: { key },
      data: {
        value: {
          ...data,
          otpHash: null,
          verified: true,
          resetTokenHash,
          resetTokenExpiresAt,
        },
      },
    });

    await this.auditService.log({
      actorId: admin.id,
      actorType: 'PLATFORM_ADMIN',
      action: 'auth.password_reset_otp_verified',
      entity: 'platform_admins',
      entityId: admin.id,
      details: { email },
      ipAddress: ip,
    });

    return {
      success: true,
      message: 'OTP verified successfully. Please enter your new password.',
      resetToken,
      expiresIn: 600,
    };
  }

  /**
   * Step 3: Set a new Super Admin password using the verified single-use reset token
   */
  async resetPasswordWithOtp(dto: ResetPasswordDto, ip?: string) {
    const { email, admin, key, data } = await this.getPendingResetContext(dto.email);

    if (!data.verified || !data.resetTokenHash || Date.now() > Number(data.resetTokenExpiresAt)) {
      await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});
      throw new BadRequestException('Reset session has expired. Please request a new OTP.');
    }

    if (this.hashToken(dto.resetToken.trim()) !== data.resetTokenHash) {
      throw new BadRequestException('Invalid reset token. Please restart the forgot password process.');
    }

    const newHash = await bcrypt.hash(dto.newPassword, 12);

    await this.prisma.platformAdmin.update({
      where: { id: admin.id },
      data: { passwordHash: newHash },
    });

    // Revoke all existing sessions so old credentials/tokens cannot persist
    await this.prisma.platformSession.deleteMany({
      where: { adminId: admin.id },
    });

    await this.prisma.systemSetting.delete({ where: { key } }).catch(() => {});

    await this.auditService.log({
      actorId: admin.id,
      actorType: 'PLATFORM_ADMIN',
      action: 'auth.password_reset_completed',
      entity: 'platform_admins',
      entityId: admin.id,
      details: { email },
      ipAddress: ip,
    });

    return {
      success: true,
      message: 'Password reset successful! You can now sign in with your new password.',
    };
  }

  private async generatePlatformTokens(payload: JwtPlatformPayload) {
    const accessSecret =
      this.configService.get<string>('JWT_ACCESS_SECRET') ||
      'super-secret-access-key-replace-in-production-min-32-chars';
    const refreshSecret =
      this.configService.get<string>('JWT_REFRESH_SECRET') ||
      'super-secret-refresh-key-replace-in-production-min-32-chars';

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: accessSecret,
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: refreshSecret,
        expiresIn: '7d',
      }),
    ]);

    return {
      accessToken,
      refreshToken,
      expiresIn: 900, // 15 mins in seconds
    };
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
