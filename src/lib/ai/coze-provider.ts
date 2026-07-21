import { AIProvider, TextGenerationOptions, TextGenerationResult, ImageGenerationOptions, ImageGenerationResult, TTSGenerationResult, Message } from './provider';
import { logRequest } from './logger';

export class CozeProvider implements AIProvider {
  name = 'coze';

  async generateText(options: TextGenerationOptions): Promise<TextGenerationResult> {
    const startTime = Date.now();
    
    try {
      const { LLMClient, Config, HeaderUtils } = await import('coze-coding-dev-sdk');
      
      const config = new Config();
      const client = new LLMClient(config, {});
      
      const messages: Message[] = options.messages;
      
      const stream = client.stream(messages, {
        model: options.model || 'doubao-seed-2-0-mini-260215',
        temperature: options.temperature || 0.7,
      });

      let fullContent = '';
      for await (const chunk of stream) {
        if (chunk.content) {
          fullContent += chunk.content;
        }
      }

      logRequest('coze', 'text', 200, Date.now() - startTime, 'Success');
      
      return {
        success: true,
        content: fullContent,
        statusCode: 200,
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      logRequest('coze', 'text', 0, duration, errorMessage);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  async generateImage(options: ImageGenerationOptions): Promise<ImageGenerationResult> {
    const startTime = Date.now();
    
    try {
      const { ImageGenerationClient, Config, HeaderUtils } = await import('coze-coding-dev-sdk');
      
      const config = new Config();
      const client = new ImageGenerationClient(config, {});

      const response = await client.generate({
        prompt: options.prompt,
        size: '2K',
      });

      const helper = client.getResponseHelper(response);

      if (helper.success && helper.imageUrls.length > 0) {
        logRequest('coze', 'image', 200, Date.now() - startTime, 'Success');
        
        return {
          success: true,
          imageUrl: helper.imageUrls[0],
          statusCode: 200,
        };
      } else {
        const errorMessages = helper.errorMessages?.join(', ') || 'Image generation failed';
        logRequest('coze', 'image', 500, Date.now() - startTime, errorMessages);
        
        return {
          success: false,
          error: errorMessages,
          statusCode: 500,
        };
      }
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      logRequest('coze', 'image', 0, duration, errorMessage);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  async generateTTS(text: string): Promise<TTSGenerationResult> {
    const startTime = Date.now();
    
    try {
      const { TTSClient, Config, HeaderUtils } = await import('coze-coding-dev-sdk');
      
      const config = new Config();
      const client = new TTSClient(config, {});

      const response = await client.synthesize({
        uid: 'cmc-wrong-book',
        text: text.length > 2000 ? text.substring(0, 2000) : text,
        speaker: 'zh_female_xiaohe_uranus_bigtts',
        audioFormat: 'mp3',
        sampleRate: 24000,
      });

      logRequest('coze', 'tts', 200, Date.now() - startTime, 'Success');
      
      return {
        success: true,
        audioUri: response.audioUri,
        audioSize: response.audioSize,
        statusCode: 200,
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      logRequest('coze', 'tts', 0, duration, errorMessage);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  async healthCheck(): Promise<boolean> {
    try {
      await import('coze-coding-dev-sdk');
      return true;
    } catch {
      return false;
    }
  }
}
