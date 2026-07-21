export type ErrorCode = 401 | 403 | 429 | 500 | 502 | 503 | 504 | 'timeout' | 'unknown';

export interface ErrorInfo {
  code: ErrorCode;
  message: string;
  shouldRetry: boolean;
  retryAfter?: number;
}

export function classifyError(statusCode?: number, errorMessage?: string): ErrorInfo {
  if (!statusCode) {
    if (errorMessage?.includes('timeout') || errorMessage?.includes('abort')) {
      return {
        code: 'timeout',
        message: '请求超时，请稍后重试',
        shouldRetry: true,
        retryAfter: 5000,
      };
    }
    return {
      code: 'unknown',
      message: '未知错误，请稍后重试',
      shouldRetry: false,
    };
  }

  switch (statusCode) {
    case 401:
      return {
        code: 401,
        message: '未授权，请检查 API Key',
        shouldRetry: false,
      };
    case 403:
      return {
        code: 403,
        message: '禁止访问，请检查权限',
        shouldRetry: false,
      };
    case 429:
      const retryAfter = extractRetryAfter(errorMessage);
      return {
        code: 429,
        message: '请求过于频繁，请稍后重试',
        shouldRetry: true,
        retryAfter: retryAfter || 60000,
      };
    case 500:
      return {
        code: 500,
        message: '服务器内部错误，请稍后重试',
        shouldRetry: true,
        retryAfter: 3000,
      };
    case 502:
      return {
        code: 502,
        message: '网关错误，请稍后重试',
        shouldRetry: true,
        retryAfter: 3000,
      };
    case 503:
      return {
        code: 503,
        message: '服务暂时不可用，请稍后重试',
        shouldRetry: true,
        retryAfter: 10000,
      };
    case 504:
      return {
        code: 504,
        message: '网关超时，请稍后重试',
        shouldRetry: true,
        retryAfter: 5000,
      };
    default:
      return {
        code: 'unknown',
        message: `请求失败 (${statusCode})`,
        shouldRetry: false,
      };
  }
}

function extractRetryAfter(errorMessage?: string): number | undefined {
  if (!errorMessage) return undefined;
  
  const match = errorMessage.match(/retry after (\d+)/i);
  if (match) {
    return parseInt(match[1], 10) * 1000;
  }
  
  return undefined;
}

export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 2,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error | undefined;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt < maxRetries) {
        const delay = baseDelay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw lastError || new Error('All retries failed');
}
