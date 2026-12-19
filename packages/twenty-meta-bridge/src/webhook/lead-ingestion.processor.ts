import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Job } from 'bullmq';
import axios from 'axios';
import { TwentyApiService } from '../twenty/twenty-api.service';
import { PersonMapper } from '../twenty/person-mapper';

interface LeadIngestionJob {
  leadgenId: string;
  pageId: string;
  formId: string;
  adId: string | null;
  campaignId: string | null;
}

interface MetaFieldData {
  name: string;
  values: string[];
}

interface MetaLeadResponse {
  id: string;
  created_time: string;
  ad_id?: string;
  form_id: string;
  page_id: string;
  campaign_id?: string;
  field_data: MetaFieldData[];
}

@Processor('lead-ingestion')
export class LeadIngestionProcessor extends WorkerHost {
  private readonly logger = new Logger(LeadIngestionProcessor.name);

  constructor(
    private readonly config: ConfigService,
    private readonly twentyApi: TwentyApiService,
    private readonly mapper: PersonMapper,
  ) {
    super();
  }

  async process(job: Job<LeadIngestionJob>): Promise<void> {
    const { leadgenId, pageId, formId, adId, campaignId } = job.data;
    this.logger.log(`Processing lead ${leadgenId}`);

    const token = this.config.get<string>('meta.pageAccessToken');
    const resp = await axios.get<MetaLeadResponse>(
      `https://graph.facebook.com/v19.0/${leadgenId}`,
      { params: { fields: 'field_data,ad_id,form_id,page_id,campaign_id,created_time', access_token: token } },
    );
    const lead = resp.data;

    const personData = this.mapper.mapFieldData(lead.field_data);
    const person = await this.twentyApi.createPerson({ ...personData, metaLeadId: leadgenId });

    await this.twentyApi.createLeadSource({
      platform: 'META',
      name: `Meta Form ${formId}`,
      isActive: true,
      personId: person.id,
      metaFormId: formId,
      metaPageId: pageId,
      metaAdId: adId,
      metaCampaignId: campaignId,
    });

    this.logger.log(`Ingested person ${person.id} from lead ${leadgenId}`);
  }
}
