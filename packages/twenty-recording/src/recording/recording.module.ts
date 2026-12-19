import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { RecordingController } from './recording.controller';
import { RecordingService } from './recording.service';
import { RecordingProcessor } from './recording.processor';
import { StorageService } from '../storage/storage.service';
import { MinioClient } from '../storage/minio.client';
import { WhisperService } from '../transcription/whisper.service';

@Module({
  imports: [
    BullModule.registerQueue({ name: 'transcription' }),
  ],
  controllers: [RecordingController],
  providers: [RecordingService, RecordingProcessor, StorageService, MinioClient, WhisperService],
})
export class RecordingModule {}
