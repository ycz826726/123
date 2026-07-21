import { NextRequest, NextResponse } from 'next/server';
import { getTTSProvider } from "@/lib/ai/provider-factory";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid text parameter' },
        { status: 400 }
      );
    }

    if (text.length > 2000) {
      return NextResponse.json(
        { error: 'Text too long (max 2000 characters)' },
        { status: 400 }
      );
    }

    const provider = getTTSProvider('coze');
    
    if (provider.generateTTS) {
      const result = await provider.generateTTS(text);
      
      if (result.success && result.audioUri) {
        return NextResponse.json({
          audioUri: result.audioUri,
          audioSize: result.audioSize,
        });
      }
    }

    console.warn('TTS Provider not available or failed, using fallback');
    return NextResponse.json({
      error: 'TTS service temporarily unavailable',
    }, { status: 503 });
  } catch (error) {
    console.error('TTS API error:', error);
    return NextResponse.json({
      error: 'Failed to generate speech',
    }, { status: 500 });
  }
}
