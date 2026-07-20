import { NextRequest, NextResponse } from 'next/server';
import { ImageGenerationClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { questionContent, chapter, questionType } = await request.json();

    if (!questionContent) {
      return NextResponse.json({ error: '题目内容不能为空' }, { status: 400 });
    }

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new ImageGenerationClient(config, customHeaders);

    // Generate a prompt for the summary image
    const prompt = `Create an educational infographic-style illustration for a math problem summary. 
    Chapter: ${chapter || 'Mathematics'}
    Question Type: ${questionType || 'Problem'}
    
    The image should be a clean, modern educational diagram that visually summarizes the key mathematical concept. 
    Use a light blue and white color scheme. Include relevant mathematical symbols and formulas.
    Style: minimalist, clean, educational, professional.
    The image should help students quickly understand the core concept of this type of problem.`;

    const response = await client.generate({
      prompt,
      size: '2K',
    });

    const helper = client.getResponseHelper(response);

    if (helper.success && helper.imageUrls.length > 0) {
      return NextResponse.json({ imageUrl: helper.imageUrls[0] });
    } else {
      return NextResponse.json({ error: '图片生成失败', details: helper.errorMessages }, { status: 500 });
    }
  } catch (error) {
    console.error('Generate summary image error:', error);
    return NextResponse.json({ error: '生成总结图片失败' }, { status: 500 });
  }
}
