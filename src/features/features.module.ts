import { Module } from '@nestjs/common';
import { FeaturesService } from './features.service';
import { FeaturesController } from './features.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  exports: [FeaturesService],
  controllers: [FeaturesController],
  providers: [FeaturesService],
})
export class FeaturesModule {}
