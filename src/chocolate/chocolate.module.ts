import { Module } from '@nestjs/common';
import { ChocolateService } from './chocolate.service';
import { ChocolateController } from './chocolate.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports : [PrismaModule],
  controllers: [ChocolateController],
  providers: [ChocolateService],
})
export class ChocolateModule {}
