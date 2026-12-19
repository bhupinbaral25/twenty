import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { StorageService } from '../storage/storage.service';

interface UploadBody {
  callLogId: string;
  personId: string;
  workspaceId?: string;
}

interface UploadResult {
  fileId: string;
  url: string;
}

@Injectable()
export class RecordingService {
  private readonly logger = new Logger(RecordingService.name);

  constructor(
    private readonly storage: StorageService,
    @InjectQueue('transcription') private readonly queue: Queue,
  ) {}

  async upload(buffer: Buffer, body: UploadBody): Promise<UploadResult> {
    const { callLogId, personId, workspaceId = 'default' } = body;
    const objectPath = this.storage.buildObjectPath(workspaceId, personId, callLogId);
    const storedPath = await this.storage.save(objectPath, buffer);

    await this.queue.add(
      'transcribe',
      { callLogId, objectPath, durationSeconds: null },
      { attempts: 3, backoff: { type: 'exponential', delay: 10000 }, removeOnComplete: 50 },
    );

    this.logger.log(`Uploaded recording for callLog ${callLogId}`);
    return { fileId: objectPath, url: `/api/recordings/${encodeURIComponent(objectPath)}` };
  }

  async read(fileId: string): Promise<Buffer> {
    return this.storage.read(decodeURIComponent(fileId));
  }
}
