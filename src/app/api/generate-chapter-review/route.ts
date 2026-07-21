import { NextRequest, NextResponse } from 'next/server';

type Message = { role: 'system' | 'user' | 'assistant'; content: string };

const generateMockReview = (questions: any[]) => {
  const chapterMap = new Map<string, any[]>();
  
  questions.forEach(q => {
    const chapter = q.chapter || '未分类';
    if (!chapterMap.has(chapter)) {
      chapterMap.set(chapter, []);
    }
    chapterMap.get(chapter)!.push(q);
  });

  let chapterSection = '';
  chapterMap.forEach((chapterQuestions, chapterName) => {
    chapterSection += `### ${chapterName}\n`;
    chapterSection += `- **考察知识点**：${chapterQuestions.map(q => q.type).join('、')}\n`;
    chapterSection += `- **解题方法**：根据题目类型选择合适的解题思路\n`;
    chapterSection += `- **易错点**：注意计算细节和公式应用\n\n`;
  });

  return `## 📊 整体分析
本次练习共完成 ${questions.length} 道题目。请继续努力，加强薄弱环节的练习。

## 📚 分章节知识点总结
${chapterSection}

## ⚠️ 常见错误分析
- 计算失误：注意符号和运算顺序
- 公式记错：建议多做公式默写练习
- 审题不清：仔细阅读题目要求

## 💡 学习建议
- 针对错题进行专项练习
- 建立错题本，定期复习
- 多做真题，熟悉题型

## 🎯 复习重点
- 掌握基础概念和公式
- 熟悉各种题型的解题方法
- 提高计算准确性和速度
`;
};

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

    try {
      const { LLMClient, Config, HeaderUtils } = await import('coze-coding-dev-sdk');
      const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
      const config = new Config();
      const client = new LLMClient(config, customHeaders);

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

      const messages: Message[] = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ];

      const stream = client.stream(messages, {
        model: 'doubao-seed-2-0-mini-260215',
        temperature: 0.7,
      });

      let fullContent = '';
      for await (const chunk of stream) {
        if (chunk.content) {
          fullContent += chunk.content;
        }
      }

      return NextResponse.json({ review: fullContent });
    } catch (sdkError) {
      console.warn('coze SDK 调用失败，使用降级方案:', sdkError);
      const mockReview = generateMockReview(questions);
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(encoder.encode(JSON.stringify({ review: mockReview })));
          controller.close();
        },
      });
      return new NextResponse(stream, {
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch (error) {
    console.error('生成复盘失败:', error);
    return NextResponse.json(
      { error: '生成失败，请重试' },
      { status: 500 }
    );
  }
}
