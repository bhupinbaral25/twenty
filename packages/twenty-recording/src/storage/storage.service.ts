import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { MinioClient } from './minio.client';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly mode: string;

  constructor(
    private readonly config: ConfigService,
    private readonly minio: MinioClient,
  ) {
    this.mode = config.get<string>('STORAGE_TYPE') ?? 'local';
  }

  async save(objectPath: string, data: Buffer): Promise<string> {
    if (this.mode === 's3') {
      return this.minio.upload(objectPath, data);
    }
    return this.saveLocal(objectPath, data);
  }

  private async saveLocal(objectPath: string, data: Buffer): Promise<string> {
    const basePath = this.config.get<string>('STORAGE_PATH') ?? '/data/recordings';
    const fullPath = path.join(basePath, objectPath);
    await fs.promises.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.promises.writeFile(fullPath, data);
    this.logger.log(`Saved recording to ${fullPath}`);
    return fullPath;
  }

  async read(objectPath: string): Promise<Buffer> {
    if (this.mode === 's3') {
      return this.minio.download(objectPath);
    }
    const basePath = this.config.get<string>('STORAGE_PATH') ?? '/data/recordings';
    return fs.promises.readFile(path.join(basePath, objectPath));
  }

  buildObjectPath(workspaceId: string, personId: string, callLogId: string): string {
    return `${workspaceId}/${personId}/${callLogId}/${Date.now()}.webm`;
  }
}
