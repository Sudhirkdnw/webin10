import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length, MinLength } from 'class-validator';

export class RequestPasswordResetOtpDto {
  @ApiProperty({ example: 'superadmin@webin10.in', description: 'Registered Super Admin email address' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email address is required' })
  email!: string;
}

export class VerifyPasswordResetOtpDto {
  @ApiProperty({ example: 'superadmin@webin10.in', description: 'Registered Super Admin email address' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email address is required' })
  email!: string;

  @ApiProperty({ example: '123456', description: '6-digit verification OTP sent to email' })
  @IsString()
  @IsNotEmpty({ message: 'Verification OTP is required' })
  @Length(6, 6, { message: 'OTP must be exactly 6 digits' })
  otp!: string;
}

export class ResetPasswordDto {
  @ApiProperty({ example: 'superadmin@webin10.in', description: 'Registered Super Admin email address' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email address is required' })
  email!: string;

  @ApiProperty({ description: 'Single-use verification token issued after OTP check' })
  @IsString()
  @IsNotEmpty({ message: 'Reset token is required' })
  resetToken!: string;

  @ApiProperty({ example: 'MyNewStrongPass@123', description: 'New Super Admin password (min 8 chars)' })
  @IsString()
  @MinLength(8, { message: 'New password must be at least 8 characters' })
  newPassword!: string;
}
