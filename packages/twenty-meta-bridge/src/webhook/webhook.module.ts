import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { WebhookController } from './webhook.controller';
import { WebhookService } from './webhook.service';
import { LeadIngestionProcessor } from './lead-ingestion.processor';
import { TwentyApiService } from '../twenty/twenty-api.service';
import { PersonMapper } from '../twenty/person-mapper';

@Module({
  imports: [
    BullModule.registerQueue({ name: 'lead-ingestion' }),
  ],
  controllers: [WebhookController],
  providers: [WebhookService, LeadIngestionProcessor, TwentyApiService, PersonMapper],
})
export class WebhookModule {}
