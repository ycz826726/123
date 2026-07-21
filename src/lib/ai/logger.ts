export interface RequestLog {
  timestamp: Date;
  provider: string;
  type: 'text' | 'image' | 'tts';
  statusCode: number;
  duration: number;
  error?: string;
}

export function logRequest(
  provider: string,
  type: 'text' | 'image' | 'tts',
  statusCode: number,
  duration: number,
  error?: string
): void {
  const log: RequestLog = {
    timestamp: new Date(),
    provider,
    type,
    statusCode,
    duration,
    error,
  };

  const statusColor = statusCode >= 200 && statusCode < 300 ? '\x1b[32m' :
                      statusCode >= 400 && statusCode < 500 ? '\x1b[33m' :
                      statusCode >= 500 ? '\x1b[31m' : '\x1b[36m';
  
  const errorSuffix = error ? ` | Error: ${error.substring(0, 100)}` : '';
  
  console.log(
    `[AI] [${log.timestamp.toISOString()}] ${provider.toUpperCase()} ${type} -> ${statusColor}${statusCode}\x1b[0m ` +
    `(${duration}ms)${errorSuffix}`
  );
}

export function logError(error: Error, context?: string): void {
  console.error(`[AI Error] ${context || ''}`, error);
}
