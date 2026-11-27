import { Module } from '@nestjs/common';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { AuditModule } from '../audit/audit.module';
import { CmsService } from './cms.service';
import { PublicCmsController, SuperAdminCmsController } from './cms.controller';

@Module({
  imports: [PrismaModule, AuditModule],
  controllers: [PublicCmsController, SuperAdminCmsController],
  providers: [CmsService],
  exports: [CmsService],
})
export class CmsModule {}
