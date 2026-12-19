import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class TokenRefreshService {
  private readonly logger = new Logger(TokenRefreshService.name);

  constructor(private readonly config: ConfigService) {}

  // Refresh long-lived page token every 50 days (before 60-day expiry)
  @Cron('0 3 */50 * *')
  async refreshPageToken(): Promise<void> {
    const appId = this.config.get<string>('meta.appId');
    const appSecret = this.config.get<string>('meta.appSecret');
    const currentToken = this.config.get<string>('meta.pageAccessToken');

    const resp = await axios.get<{ access_token: string; expires_in: number }>(
      'https://graph.facebook.com/v19.0/oauth/access_token',
      {
        params: {
          grant_type: 'fb_exchange_token',
          client_id: appId,
          client_secret: appSecret,
          fb_exchange_token: currentToken,
        },
      },
    );
    this.logger.log(`Token refreshed, expires in ${resp.data.expires_in}s`);
    // In production: persist the new token to a config store / env secret
    this.logger.warn('New token obtained — update META_PAGE_ACCESS_TOKEN in your environment');
  }
}
