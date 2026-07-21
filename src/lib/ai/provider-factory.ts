import { AIProvider } from './provider';
import { ApimartProvider } from './apimart-provider';
import { CozeProvider } from './coze-provider';

export type ProviderType = 'apimart' | 'coze' | 'auto';

let textProvider: AIProvider | null = null;
let imageProvider: AIProvider | null = null;
let ttsProvider: AIProvider | null = null;

export function getTextProvider(type: ProviderType = 'auto'): AIProvider {
  if (textProvider) return textProvider;
  
  if (type === 'apimart') {
    textProvider = new ApimartProvider();
  } else if (type === 'coze') {
    textProvider = new CozeProvider();
  } else {
    textProvider = new ApimartProvider();
  }
  
  return textProvider;
}

export function getImageProvider(type: ProviderType = 'auto'): AIProvider {
  if (imageProvider) return imageProvider;
  
  if (type === 'apimart') {
    imageProvider = new ApimartProvider();
  } else if (type === 'coze') {
    imageProvider = new CozeProvider();
  } else {
    imageProvider = new ApimartProvider();
  }
  
  return imageProvider;
}

export function getTTSProvider(type: ProviderType = 'auto'): AIProvider {
  if (ttsProvider) return ttsProvider;
  
  if (type === 'coze') {
    ttsProvider = new CozeProvider();
  } else {
    ttsProvider = new CozeProvider();
  }
  
  return ttsProvider;
}

export function createProvider(type: 'apimart' | 'coze'): AIProvider {
  if (type === 'apimart') {
    return new ApimartProvider();
  }
  return new CozeProvider();
}

export function resetProviders(): void {
  textProvider = null;
  imageProvider = null;
  ttsProvider = null;
}
