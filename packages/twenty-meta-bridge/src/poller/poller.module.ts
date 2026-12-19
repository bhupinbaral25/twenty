import { Module } from '@nestjs/common';
import { CampaignPollerService } from './campaign-poller.service';
import { MetricsWriterService } from './metrics-writer.service';
import { TwentyApiService } from '../twenty/twenty-api.service';

@Module({
  providers: [CampaignPollerService, MetricsWriterService, TwentyApiService],
})
export class PollerModule {}
