import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  Res,
  HttpCode,
  Logger,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { RecordingService } from './recording.service';

interface UploadBody {
  callLogId: string;
  personId: string;
  workspaceId?: string;
}

@Controller('api/recordings')
export class RecordingController {
  private readonly logger = new Logger(RecordingController.name);

  constructor(private readonly service: RecordingService) {}

  @Post('upload')
  @HttpCode(201)
  @UseInterceptors(FileInterceptor('audioBlob'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: UploadBody,
  ): Promise<{ fileId: string; url: string }> {
    return this.service.upload(file.buffer, body);
  }

  @Get(':fileId')
  async serve(@Param('fileId') fileId: string, @Res() res: Response): Promise<void> {
    const buffer = await this.service.read(fileId);
    res.set('Content-Type', 'audio/webm');
    res.send(buffer);
  }
}
