import { NextRequest, NextResponse } from 'next/server';
import { getTextProvider } from "@/lib/ai/provider-factory";
import { generateMockReview } from "@/lib/ai/mock-data";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questions } = body;

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json(
        { error: '请提供题目数据' },
        { status: 400 }
      );
    }

    const questionList = questions
      .map(
        (q: any, i: number) => `
第${q.index}题 (${q.chapter} · ${q.type} · ${q.difficulty}):
题目：${q.content}
正确答案：${q.answer}
解析：${q.explanation}
`
      )
      .join('\n');

    const systemPrompt = `你是一位经验丰富的高等数学教师，擅长帮助学生进行知识复盘和总结。
请用中文回答，语言简洁明了，适合大一学生阅读。使用 Markdown 格式。`;

    const userMessage = `请根据以下${questions.length}道题目，生成一份详细的知识复盘文档。

要求：
1. 按章节分类总结知识点
2. 指出每道题考察的核心概念和解题方法
3. 总结常见错误和易错点
4. 给出学习建议和复习重点

题目列表：
${questionList}

请按以下格式输出：

## 📊 整体分析
（对本次练习的整体评价）

## 📚 分章节知识点总结
### [章节名]
- **考察知识点**：...
- **解题方法**：...
- **易错点**：...

## ⚠️ 常见错误分析
（总结本次练习中的典型错误）

## 💡 学习建议
（针对本次练习的复习建议）

## 🎯 复习重点
（需要重点掌握的知识点）`;

    const provider = getTextProvider('apimart');
    const result = await provider.generateText({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.7,
    });

    if (result.success && result.content) {
      return NextResponse.json({ review: result.content });
    } else {
      const mockReview = generateMockReview(questions);
      return NextResponse.json({ review: mockReview });
    }
  } catch (error) {
    console.error('生成复盘失败:', error);
    const body = await request.json();
    const { questions } = body;
    const mockReview = generateMockReview(questions);
    return NextResponse.json({ review: mockReview });
  }
}
