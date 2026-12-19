import {
  Controller,
  Get,
  Post,
  Query,
  Body,
  Headers,
  RawBody,
  HttpCode,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { WebhookService } from './webhook.service';

@Controller('webhooks/meta/leadgen')
export class WebhookController {
  private readonly logger = new Logger(WebhookController.name);

  constructor(private readonly webhookService: WebhookService) {}

  @Get()
  verify(
    @Query('hub.mode') mode: string,
    @Query('hub.verify_token') token: string,
    @Query('hub.challenge') challenge: string,
  ): string {
    if (mode === 'subscribe' && this.webhookService.verifyToken(token)) {
      return challenge;
    }
    throw new BadRequestException('Webhook verification failed');
  }

  @Post()
  @HttpCode(200)
  async receive(
    @RawBody() rawBody: Buffer,
    @Headers('x-hub-signature-256') signature: string,
    @Body() body: Record<string, unknown>,
  ): Promise<{ ok: boolean }> {
    if (!this.webhookService.validateSignature(rawBody, signature)) {
      throw new BadRequestException('Invalid signature');
    }
    await this.webhookService.enqueueLeads(body);
    return { ok: true };
  }
}
