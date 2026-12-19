import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Job } from 'bullmq';
import axios from 'axios';
import { StorageService } from '../storage/storage.service';
import { WhisperService } from '../transcription/whisper.service';

interface TranscriptionJob {
  callLogId: string;
  objectPath: string;
  durationSeconds: number | null;
}

@Processor('transcription')
export class RecordingProcessor extends WorkerHost {
  private readonly logger = new Logger(RecordingProcessor.name);

  constructor(
    private readonly config: ConfigService,
    private readonly storage: StorageService,
    private readonly whisper: WhisperService,
  ) {
    super();
  }

  async process(job: Job<TranscriptionJob>): Promise<void> {
    const { callLogId, objectPath } = job.data;
    this.logger.log(`Transcribing ${objectPath}`);

    const audioBuffer = await this.storage.read(objectPath);
    const filename = objectPath.split('/').pop() ?? 'recording.webm';
    const text = await this.whisper.transcribe(audioBuffer, filename);

    await this.updateCallLog(callLogId, text);
    this.logger.log(`Transcription done for callLog ${callLogId}`);
  }

  private async updateCallLog(callLogId: string, transcription: string): Promise<void> {
    const url = this.config.get<string>('TWENTY_API_URL') ?? 'http://twenty-server:3000';
    const key = this.config.get<string>('TWENTY_API_KEY') ?? '';
    await axios.patch(
      `${url}/rest/callLogs/${callLogId}`,
      { transcriptText: transcription, transcriptionStatus: 'DONE' },
      { headers: { Authorization: `Bearer ${key}` } },
    );
  }
}
