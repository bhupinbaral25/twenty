import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import FormData from 'form-data';

@Injectable()
export class WhisperService {
  private readonly logger = new Logger(WhisperService.name);
  private readonly mode: string;

  constructor(private readonly config: ConfigService) {
    this.mode = config.get<string>('WHISPER_MODE') ?? 'local';
  }

  async transcribe(audioBuffer: Buffer, filename: string): Promise<string> {
    if (this.mode === 'api') {
      return this.transcribeViaApi(audioBuffer, filename);
    }
    return this.transcribeLocal(audioBuffer, filename);
  }

  private async transcribeLocal(audioBuffer: Buffer, filename: string): Promise<string> {
    const url = this.config.get<string>('WHISPER_LOCAL_URL') ?? 'http://whisper:8080';
    const form = new FormData();
    form.append('audio_file', audioBuffer, { filename, contentType: 'audio/webm' });
    const resp = await axios.post<{ text: string }>(
      `${url}/asr?task=transcribe&language=en&output=txt`,
      form,
      { headers: form.getHeaders() },
    );
    return resp.data.text ?? '';
  }

  private async transcribeViaApi(audioBuffer: Buffer, filename: string): Promise<string> {
    const apiKey = this.config.get<string>('OPENAI_API_KEY') ?? '';
    const form = new FormData();
    form.append('file', audioBuffer, { filename, contentType: 'audio/webm' });
    form.append('model', 'whisper-1');
    const resp = await axios.post<{ text: string }>(
      'https://api.openai.com/v1/audio/transcriptions',
      form,
      { headers: { ...form.getHeaders(), Authorization: `Bearer ${apiKey}` } },
    );
    return resp.data.text ?? '';
  }
}
