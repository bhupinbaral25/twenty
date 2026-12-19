import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { BullModule } from '@nestjs/bullmq';
import { metaConfig } from './config/meta.config';
import { WebhookModule } from './webhook/webhook.module';
import { PollerModule } from './poller/poller.module';
import { TokenModule } from './token/token.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [metaConfig] }),
    ScheduleModule.forRoot(),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST ?? 'redis',
        port: parseInt(process.env.REDIS_PORT ?? '6379'),
      },
    }),
    WebhookModule,
    PollerModule,
    TokenModule,
  ],
})
export class AppModule {}
