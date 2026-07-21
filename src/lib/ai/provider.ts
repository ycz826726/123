export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface TextGenerationOptions {
  messages: Message[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface ImageGenerationOptions {
  prompt: string;
  model?: string;
  size?: string;
  resolution?: string;
  n?: number;
}

export interface TextGenerationResult {
  success: boolean;
  content?: string;
  error?: string;
  statusCode?: number;
  usage?: {
    promptTokens?: number;
    completionTokens?: number;
    totalTokens?: number;
  };
}

export interface ImageGenerationResult {
  success: boolean;
  imageUrl?: string;
  error?: string;
  statusCode?: number;
}

export interface TTSGenerationResult {
  success: boolean;
  audioUri?: string;
  audioSize?: number;
  error?: string;
  statusCode?: number;
}

export interface AIProvider {
  name: string;
  generateText(options: TextGenerationOptions): Promise<TextGenerationResult>;
  generateImage(options: ImageGenerationOptions): Promise<ImageGenerationResult>;
  generateTTS?(text: string): Promise<TTSGenerationResult>;
  healthCheck?(): Promise<boolean>;
}
