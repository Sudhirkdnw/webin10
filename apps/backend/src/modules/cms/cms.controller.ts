import {
  Controller,
  Get,
  Put,
  Post,
  Body,
  UseGuards,
  Ip,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtPlatformGuard } from '@/common/guards/jwt-platform.guard';
import { PlatformRoleGuard } from '@/common/guards/platform-role.guard';
import { RequirePlatformRoles } from '@/common/decorators/require-roles.decorator';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { PlatformRole, AuthenticatedUser } from '@webin10/shared-types';
import { CmsService } from './cms.service';
import { UpdateLandingCmsDto } from './dto/landing-cms.dto';

@ApiTags('Public - Landing Page CMS')
@Controller('public/cms')
export class PublicCmsController {
  constructor(private readonly cmsService: CmsService) {}

  @Get('landing')
  @ApiOperation({ summary: 'Get dynamic landing page CMS content (No auth required)' })
  async getLandingPage() {
    return this.cmsService.getLandingPageContent();
  }
}

@ApiTags('Super Admin - Landing Page CMS')
@ApiBearerAuth()
@UseGuards(JwtPlatformGuard, PlatformRoleGuard)
@Controller('super-admin/cms')
export class SuperAdminCmsController {
  constructor(private readonly cmsService: CmsService) {}

  @Get('landing')
  @ApiOperation({ summary: 'Get landing page CMS content for super admin editor' })
  @RequirePlatformRoles(
    PlatformRole.PLATFORM_OWNER,
    PlatformRole.SUPER_ADMIN,
    PlatformRole.PLATFORM_OPERATIONS,
  )
  async getLandingPageForAdmin() {
    return this.cmsService.getLandingPageContent();
  }

  @Put('landing')
  @ApiOperation({ summary: 'Update landing page CMS content' })
  @RequirePlatformRoles(PlatformRole.PLATFORM_OWNER, PlatformRole.SUPER_ADMIN)
  async updateLandingPage(
    @Body() dto: UpdateLandingCmsDto,
    @CurrentUser() admin: AuthenticatedUser,
    @Ip() ip: string,
  ) {
    return this.cmsService.updateLandingPageContent(dto, admin.id, ip);
  }

  @Post('landing/reset')
  @ApiOperation({ summary: 'Reset landing page CMS content to factory defaults' })
  @RequirePlatformRoles(PlatformRole.PLATFORM_OWNER, PlatformRole.SUPER_ADMIN)
  async resetLandingPage(
    @CurrentUser() admin: AuthenticatedUser,
    @Ip() ip: string,
  ) {
    return this.cmsService.resetToDefaults(admin.id, ip);
  }
}
