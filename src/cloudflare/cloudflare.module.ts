import { Module } from '@nestjs/common';
import { CloudflareService } from './cloudflare.service';
import { S3Client } from '@aws-sdk/client-s3';

@Module({
  imports: [],
  providers: [CloudflareService, S3Client],
  controllers: [],
  exports: [CloudflareService],
})
export class CloudflareModule {}
