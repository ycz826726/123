import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/drizzle-client';
import { blogPosts } from '@/storage/database/shared/schema';
import { getTextProvider } from "@/lib/ai/provider-factory";
import { generateMockArticle } from "@/lib/ai/mock-data";

export async function POST(request: NextRequest) {
  try {
    const systemPrompt = `你是一位风趣幽默的数学学习博主，专注于高等数学竞赛（CMC）相关内容。

请写一篇关于高等数学竞赛或数学学习的文章，要求：
1. 标题吸引人，有趣味性
2. 内容轻松幽默，但知识点准确
3. 字数控制在 300-500 字
4. 使用 Markdown 格式，包含小标题
5. 可以包含一些学习建议或趣味故事

输出格式：
## 标题
[文章标题]

## 摘要
[文章摘要，50字以内]

## 正文
[文章正文内容]`;

    const userMessage = `请写一篇关于全国大学生高等数学竞赛（CMC）的新文章。

主题可以是：
- 竞赛备考经验
- 数学学习技巧
- 有趣的数学概念
- 竞赛趣闻轶事

请发挥创意，写出一篇有趣又有料的文章！`;

    const provider = getTextProvider('apimart');
    const result = await provider.generateText({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.8,
    });

    let title: string, summary: string, content: string;

    if (result.success && result.content) {
      const fullContent = result.content;
      
      const titleMatch = fullContent.match(/## 标题\s*\n([^\n]+)/);
      const summaryMatch = fullContent.match(/## 摘要\s*\n([^\n]+)/);
      const contentMatch = fullContent.match(/## 正文\s*\n([\s\S]+)/);

      title = titleMatch ? titleMatch[1].trim() : '无标题';
      summary = summaryMatch ? summaryMatch[1].trim() : fullContent.substring(0, 100) + '...';
      content = contentMatch ? contentMatch[1].trim() : fullContent;
    } else {
      const mockArticle = generateMockArticle();
      title = mockArticle.title;
      summary = mockArticle.summary;
      content = mockArticle.content;
    }

    const insertedPosts = await db
      .insert(blogPosts)
      .values({
        title,
        summary,
        content,
      })
      .returning();

    if (insertedPosts.length === 0) {
      return NextResponse.json({ error: '保存失败' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      article: insertedPosts[0]
    });
  } catch (error) {
    console.error('Generate blog error:', error);
    
    try {
      const mockArticle = generateMockArticle();
      
      const insertedPosts = await db
        .insert(blogPosts)
        .values({
          title: mockArticle.title,
          summary: mockArticle.summary,
          content: mockArticle.content,
        })
        .returning();

      if (insertedPosts.length === 0) {
        return NextResponse.json({ error: '保存失败' }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        article: insertedPosts[0]
      });
    } catch (dbError) {
      return NextResponse.json({ error: '生成失败' }, { status: 500 });
    }
  }
}
