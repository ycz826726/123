import { NextRequest, NextResponse } from 'next/server';
import { getImageProvider } from "@/lib/ai/provider-factory";
import { getMockImageUrl } from "@/lib/ai/mock-data";

export async function POST(request: NextRequest) {
  try {
    const { questionContent, chapter, questionType } = await request.json();

    if (!questionContent) {
      return NextResponse.json({ error: '题目内容不能为空' }, { status: 400 });
    }

    const prompt = `Create an educational infographic-style illustration for a math problem summary. 
    Chapter: ${chapter || 'Mathematics'}
    Question Type: ${questionType || 'Problem'}
    
    The image should be a clean, modern educational diagram that visually summarizes the key mathematical concept. 
    Use a light blue and white color scheme. Include relevant mathematical symbols and formulas.
    Style: minimalist, clean, educational, professional.
    The image should help students quickly understand the core concept of this type of problem.`;

    const provider = getImageProvider('apimart');
    const result = await provider.generateImage({
      prompt,
      size: '16:9',
      resolution: '2k',
    });

    if (result.success && result.imageUrl) {
      return NextResponse.json({ imageUrl: result.imageUrl });
    } else {
      return NextResponse.json({ imageUrl: getMockImageUrl() });
    }
  } catch (error) {
    console.error('Generate summary image error:', error);
    return NextResponse.json({ imageUrl: getMockImageUrl() });
  }
}
