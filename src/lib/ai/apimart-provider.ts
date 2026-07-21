import { AIProvider, TextGenerationOptions, TextGenerationResult, ImageGenerationOptions, ImageGenerationResult, Message } from './provider';
import { logRequest } from './logger';

interface ApimartTextResponse {
  code: number;
  data: {
    id: string;
    object: string;
    created: number;
    model: string;
    choices: Array<{
      index: number;
      message: {
        role: string;
        content: string;
      };
      finish_reason: string;
    }>;
    usage: {
      prompt_tokens: number;
      completion_tokens: number;
      total_tokens: number;
    };
  };
}

interface ApimartImageResponse {
  code: number;
  data: {
    id: string;
    object: string;
    created: number;
    model: string;
    data: Array<{
      url: string;
    }>;
  };
}

export class ApimartProvider implements AIProvider {
  name = 'apimart';
  private apiKey: string;
  private textModel: string;
  private imageModel: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = process.env.APIMART_API_KEY || '';
    this.textModel = process.env.APIMART_TEXT_MODEL || 'gpt-5.2-pro';
    this.imageModel = process.env.APIMART_IMAGE_MODEL || 'gpt-image-2';
    this.baseUrl = process.env.APIMART_BASE_URL || 'https://api.apimart.ai/v1';
  }

  private buildHeaders(): Record<string, string> {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  private transformMessages(messages: Message[]): any[] {
    return messages.map(msg => ({
      role: msg.role,
      content: [{
        type: 'input_text',
        text: msg.content,
      }],
    }));
  }

  async generateText(options: TextGenerationOptions): Promise<TextGenerationResult> {
    const startTime = Date.now();
    const model = options.model || this.textModel;

    if (!this.apiKey) {
      logRequest('apimart', 'text', 401, Date.now() - startTime, 'API key not configured');
      return { success: false, error: 'API key not configured', statusCode: 401 };
    }

    const payload = {
      model,
      input: this.transformMessages(options.messages),
    };

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: this.buildHeaders(),
        body: JSON.stringify(payload),
      });

      const duration = Date.now() - startTime;

      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unknown error');
        logRequest('apimart', 'text', response.status, duration, errorText);
        
        return {
          success: false,
          error: errorText,
          statusCode: response.status,
        };
      }

      const data: ApimartTextResponse = await response.json();

      if (data.code !== 200) {
        logRequest('apimart', 'text', data.code, duration, JSON.stringify(data));
        return {
          success: false,
          error: data.data?.choices?.[0]?.message?.content || 'API error',
          statusCode: data.code,
        };
      }

      const content = data.data?.choices?.[0]?.message?.content || '';
      
      logRequest('apimart', 'text', 200, duration, 'Success');
      
      return {
        success: true,
        content,
        statusCode: 200,
        usage: {
          promptTokens: data.data?.usage?.prompt_tokens,
          completionTokens: data.data?.usage?.completion_tokens,
          totalTokens: data.data?.usage?.total_tokens,
        },
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      logRequest('apimart', 'text', 0, duration, errorMessage);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  async generateImage(options: ImageGenerationOptions): Promise<ImageGenerationResult> {
    const startTime = Date.now();
    const model = options.model || this.imageModel;
    const size = options.size || '16:9';
    const resolution = options.resolution || '2k';
    const n = options.n || 1;

    if (!this.apiKey) {
      logRequest('apimart', 'image', 401, Date.now() - startTime, 'API key not configured');
      return { success: false, error: 'API key not configured', statusCode: 401 };
    }

    const payload = {
      model,
      prompt: options.prompt,
      n,
      size,
      resolution,
    };

    try {
      const response = await fetch(`${this.baseUrl}/images/generations`, {
        method: 'POST',
        headers: this.buildHeaders(),
        body: JSON.stringify(payload),
      });

      const duration = Date.now() - startTime;

      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unknown error');
        logRequest('apimart', 'image', response.status, duration, errorText);
        
        return {
          success: false,
          error: errorText,
          statusCode: response.status,
        };
      }

      const data: ApimartImageResponse = await response.json();

      if (data.code !== 200) {
        logRequest('apimart', 'image', data.code, duration, JSON.stringify(data));
        return {
          success: false,
          error: 'Image generation failed',
          statusCode: data.code,
        };
      }

      const imageUrl = data.data?.data?.[0]?.url || '';
      
      logRequest('apimart', 'image', 200, duration, 'Success');
      
      return {
        success: true,
        imageUrl,
        statusCode: 200,
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      logRequest('apimart', 'image', 0, duration, errorMessage);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  async healthCheck(): Promise<boolean> {
    if (!this.apiKey) return false;
    
    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: this.buildHeaders(),
        body: JSON.stringify({
          model: this.textModel,
          input: [{ role: 'user', content: [{ type: 'input_text', text: 'hello' }] }],
        }),
      });
      
      return response.ok;
    } catch {
      return false;
    }
  }
}
