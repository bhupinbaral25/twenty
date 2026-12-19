import { Injectable, Logger } from '@nestjs/common';
import { TwentyApiService } from '../twenty/twenty-api.service';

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

const STATUS_MAP: Record<string, string> = {
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  ARCHIVED: 'ARCHIVED',
  DELETED: 'ARCHIVED',
};

@Injectable()
export class MetricsWriterService {
  private readonly logger = new Logger(MetricsWriterService.name);

  constructor(private readonly twentyApi: TwentyApiService) {}

  async writeCampaign(campaign: MetaCampaign): Promise<void> {
    const record = await this.twentyApi.upsertCampaign(campaign.id, {
      name: campaign.name,
      status: STATUS_MAP[campaign.status] ?? 'PAUSED',
      objective: campaign.objective ?? null,
      budgetCents: campaign.daily_budget ? Math.round(parseFloat(campaign.daily_budget)) : null,
      startDate: campaign.start_time ?? null,
      endDate: campaign.stop_time ?? null,
    });

    const insight = campaign.insights?.data?.[0];
    if (insight) {
      const impressions = parseInt(insight.impressions ?? '0', 10);
      const clicks = parseInt(insight.clicks ?? '0', 10);
      const leads = parseInt(insight.leads ?? '0', 10);
      const spendCents = Math.round(parseFloat(insight.spend ?? '0') * 100);
      const costPerLeadCents = leads > 0 ? Math.round(spendCents / leads) : null;

      await this.twentyApi.createCampaignMetrics({
        date: new Date().toISOString(),
        impressions,
        clicks,
        leads,
        spendCents,
        costPerLeadCents,
        campaign: { connect: { id: record.id } },
      });
    }
  }
}
