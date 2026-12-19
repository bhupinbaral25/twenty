import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { ConfigService } from '@nestjs/config';
import { ImportService } from './import.service';
import { ColumnMapping } from '../mapper/column-mapper';
import * as path from 'path';

@Controller('api/import')
export class ImportController {
  private readonly logger = new Logger(ImportController.name);

  constructor(
    private readonly importService: ImportService,
    private readonly config: ConfigService,
  ) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          cb(null, process.env.TEMP_UPLOAD_PATH ?? '/tmp/imports');
        },
        filename: (req, file, cb) => {
          const unique = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
          cb(null, `${unique}${path.extname(file.originalname)}`);
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 },
      fileFilter: (req, file, cb) => {
        const allowed = ['.xlsx', '.xls', '.csv'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
          cb(null, true);
        } else {
          cb(new BadRequestException('Only .xlsx, .xls, .csv files allowed'), false);
        }
      },
    }),
  )
  async upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');

    const preview = await this.importService.preview(file.path);

    return {
      filePath: file.path,
      fileName: file.originalname,
      ...preview,
    };
  }

  @Get('preview')
  async previewFile(@Body() body: { filePath: string }) {
    return this.importService.preview(body.filePath);
  }

  @Post('confirm')
  async confirm(
    @Body() body: {
      filePath: string;
      fileName: string;
      mapping: ColumnMapping;
      conflictStrategy: 'SKIP' | 'MERGE' | 'CREATE_ANYWAY';
    },
  ) {
    const { filePath, fileName, mapping, conflictStrategy } = body;

    if (!filePath || !mapping) {
      throw new BadRequestException('filePath and mapping required');
    }

    const batchId = await this.importService.startImport(
      filePath,
      fileName,
      mapping,
      conflictStrategy ?? 'SKIP',
    );

    return { batchId };
  }

  @Get('batches')
  async listBatches() {
    return this.importService.listBatches();
  }

  @Get('batches/:id')
  async getBatch(@Param('id') id: string) {
    return this.importService.getBatch(id);
  }

  @Get('batches/:id/errors')
  async getBatchErrors(@Param('id') id: string) {
    const batch = await this.importService.getBatch(id) as Record<string, unknown>;
    return batch?.errorLog ?? [];
  }

  @Post('batches/:id/retry')
  async retryBatch(@Param('id') id: string) {
    this.logger.log(`Retry requested for batch ${id}`);
    return { message: 'Retry not yet implemented — re-upload the file' };
  }
}
