import { registerAs } from '@nestjs/config';

export const metaConfig = registerAs('meta', () => ({
  appId: process.env.META_APP_ID ?? '',
  appSecret: process.env.META_APP_SECRET ?? '',
  verifyToken: process.env.META_VERIFY_TOKEN ?? '',
  pageAccessToken: process.env.META_PAGE_ACCESS_TOKEN ?? '',
  adAccountId: process.env.META_AD_ACCOUNT_ID ?? '',
  twentyApiUrl: process.env.TWENTY_API_URL ?? 'http://twenty-server:3000',
  twentyApiKey: process.env.TWENTY_API_KEY ?? '',
}));
