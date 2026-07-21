import { NextRequest, NextResponse } from 'next/server';

const getMockImageUrl = () => {
  const images = [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=educational%20mathematics%20infographic%20with%20calculus%20formulas%20and%20mathematical%20symbols%20light%20blue%20white%20background%20minimalist%20clean%20style&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20math%20education%20diagram%20with%20limits%20derivatives%20integrals%20concepts%20professional%20educational%20style&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mathematical%20problem%20solving%20flowchart%20with%20equations%20and%20formulas%20clean%20modern%20design&image_size=landscape_16_9',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=calculus%20concept%20visualization%20with%20graphs%20and%20functions%20educational%20illustration%20blue%20theme&image_size=landscape_16_9',
  ];
  return images[Math.floor(Math.random() * images.length)];
};

export async function POST(request: NextRequest) {
  try {
    const { questionContent, chapter, questionType } = await request.json();

    if (!questionContent) {
      return NextResponse.json({ error: '题目内容不能为空' }, { status: 400 });
    }

    try {
      const { ImageGenerationClient, Config, HeaderUtils } = await import('coze-coding-dev-sdk');
      const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
      const config = new Config();
      const client = new ImageGenerationClient(config, customHeaders);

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
        console.warn('coze image generation failed, using fallback');
        return NextResponse.json({ imageUrl: getMockImageUrl() });
      }
    } catch (sdkError) {
      console.warn('coze SDK 调用失败，使用降级方案:', sdkError);
      return NextResponse.json({ imageUrl: getMockImageUrl() });
    }
  } catch (error) {
    console.error('Generate summary image error:', error);
    return NextResponse.json({ imageUrl: getMockImageUrl() });
  }
}
