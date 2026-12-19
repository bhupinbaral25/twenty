import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { MetricsWriterService } from './metrics-writer.service';

interface MetaCampaign {
  id: string;
  name: string;
  status: string;
  objective?: string;
  daily_budget?: string;
  start_time?: string;
  stop_time?: string;
  insights?: { data: Array<{ impressions: string; clicks: string; leads?: string; spend: string }> };
}

interface MetaCampaignListResp {
  data: MetaCampaign[];
}

@Injectable()
export class CampaignPollerService {
  private readonly logger = new Logger(CampaignPollerService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly writer: MetricsWriterService,
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async pollCampaigns(): Promise<void> {
    this.logger.log('Polling Meta campaigns');
    const token = this.config.get<string>('meta.pageAccessToken');
    const accountId = this.config.get<string>('meta.adAccountId');

    const resp = await axios.get<MetaCampaignListResp>(
      `https://graph.facebook.com/v19.0/${accountId}/campaigns`,
      {
        params: {
          fields: 'id,name,status,objective,daily_budget,start_time,stop_time,insights{impressions,clicks,leads,spend}',
          date_preset: 'last_30d',
          access_token: token,
        },
      },
    );

    for (const campaign of resp.data.data) {
      await this.writer.writeCampaign(campaign);
    }
    this.logger.log(`Polled ${resp.data.data.length} campaigns`);
  }
}
