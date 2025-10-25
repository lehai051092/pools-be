import { HttpException, Injectable } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import { cloudflareConfig } from '@config/cloudflare.config';

@Injectable()
export class CloudflareService {
  private s3client: S3Client;

  constructor() {
    this.s3client = new S3Client({
      region: cloudflareConfig.region,
      endpoint: cloudflareConfig.endpoint,
      credentials: {
        accessKeyId: cloudflareConfig.accessKeyID,
        secretAccessKey: cloudflareConfig.secretAccessKey,
      },
    });
  }

  async uploadObject(object: any) {
    const extension = object.originalname.split('.').pop();
    const filename = uuidv4() + '.' + extension;

    try {
      await this.s3client.send(
        new PutObjectCommand({
          Bucket: cloudflareConfig.bucket,
          Key: filename,
          Body: object.buffer,
          ContentType: object.mimetype,
        }),
      );

      return filename;
    } catch (error) {
      throw new HttpException('Upload object failed', 500);
    }
  }
}
