import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Minio from 'minio';

@Injectable()
export class MinioClient {
  private readonly logger = new Logger(MinioClient.name);
  private readonly client: Minio.Client;
  private readonly bucket: string;

  constructor(private readonly config: ConfigService) {
    const endpoint = config.get<string>('MINIO_ENDPOINT') ?? 'http://minio:9000';
    const url = new URL(endpoint);
    this.client = new Minio.Client({
      endPoint: url.hostname,
      port: parseInt(url.port || '9000'),
      useSSL: url.protocol === 'https:',
      accessKey: config.get<string>('MINIO_ACCESS_KEY') ?? '',
      secretKey: config.get<string>('MINIO_SECRET_KEY') ?? '',
    });
    this.bucket = config.get<string>('MINIO_BUCKET') ?? 'crm-recordings';
  }

  async upload(objectPath: string, data: Buffer): Promise<string> {
    await this.ensureBucket();
    await this.client.putObject(this.bucket, objectPath, data, data.length, { 'Content-Type': 'audio/webm' });
    this.logger.log(`Uploaded to minio: ${objectPath}`);
    return `minio://${this.bucket}/${objectPath}`;
  }

  async download(objectPath: string): Promise<Buffer> {
    const stream = await this.client.getObject(this.bucket, objectPath);
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      stream.on('data', (c: Buffer) => chunks.push(c));
      stream.on('end', () => resolve(Buffer.concat(chunks)));
      stream.on('error', reject);
    });
  }

  private async ensureBucket(): Promise<void> {
    const exists = await this.client.bucketExists(this.bucket);
    if (!exists) {
      await this.client.makeBucket(this.bucket, 'us-east-1');
    }
  }
}
