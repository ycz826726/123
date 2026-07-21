import { NextRequest, NextResponse } from "next/server";

type Message = { role: "system" | "user" | "assistant"; content: string };

const generateMockTextSummary = (chapter: string, questions: any[] | undefined) => {
  const questionCount = questions?.length || 1;
  return `## 📌 题目核心

本题（或本组题目）主要考查**${chapter || '高等数学'}**章节的核心知识点。这类题目通常涉及基本概念的理解和公式的灵活应用。

## 🛠️ 解题思路

1. **仔细审题**：明确题目要求，找出关键条件和限制
2. **选择方法**：根据题目类型选择合适的解题方法
3. **分步计算**：按照步骤逐步推导，避免跳跃
4. **验证结果**：检查答案是否合理，是否满足题目条件

## ⚠️ 易错点

- 计算失误：注意符号和运算顺序
- 公式记错：建议多做公式默写练习
- 审题不清：仔细阅读题目要求
- 遗漏条件：注意题目中的隐含条件

## 💡 举一反三

${questionCount > 1 ? '这类题目通常有多种变体形式，掌握核心方法后可以灵活应对不同的出题角度。' : '掌握这道题后，可以尝试类似的题目进行巩固练习，加深对知识点的理解。'}

## 🎯 复习建议

- 针对错题进行专项练习
- 建立错题本，定期复习
- 多做真题，熟悉题型
- 掌握基础概念和公式，提高计算准确性和速度`;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, correctAnswer, chapter, questions } = body;

    try {
      const { LLMClient, Config, HeaderUtils } = await import("coze-coding-dev-sdk");
      const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);

      const config = new Config();
      const client = new LLMClient(config, customHeaders);

      const systemPrompt = `你是一位高等数学教学助手。学生会给你一道或一组题目。

你需要生成一段 300-400 字的题目总结，包含：
1. **题目核心**：这些题目考查的核心知识点是什么
2. **解题思路**：正确的解题步骤和关键方法
3. **易错点**：学生在这类题目中容易犯的错误
4. **举一反三**：类似题目的解题技巧

请用简洁、清晰的语气输出，适合大一学生阅读。使用 Markdown 格式。`;

      let userMessage: string;
      
      if (questions && questions.length > 0) {
        const questionsText = questions.map((q: any, i: number) => 
          `### 题目 ${i + 1}\n${q.content}\n\n**答案**: ${q.answer}\n**题型**: ${q.type}`
        ).join('\n\n');
        
        userMessage = `## 同类练习题目（共 ${questions.length} 道）
${questionsText}

## 所属章节
${chapter}

请对这 ${questions.length} 道同类练习题目进行综合总结，提炼核心知识点和解题方法。`;
      } else {
        userMessage = `## 题目
${question}

## 正确答案
${correctAnswer}

## 所属章节
${chapter}`;
      }

      const messages: Message[] = [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ];

      const stream = client.stream(messages, {
        model: "doubao-seed-2-0-mini-260215",
        temperature: 0.7,
      });

      const encoder = new TextEncoder();
      let fullContent = "";

      const readableStream = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of stream) {
              if (chunk.content) {
                fullContent += chunk.content;
                const sseData = `data: ${JSON.stringify({ content: chunk.content })}\n\n`;
                controller.enqueue(encoder.encode(sseData));
              }
            }
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          } catch (error) {
            controller.error(error);
          }
        },
      });

      return new Response(readableStream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    } catch (sdkError) {
      console.warn("coze SDK 调用失败，使用降级方案:", sdkError);
      const mockSummary = generateMockTextSummary(chapter, questions);
      const encoder = new TextEncoder();
      
      const readableStream = new ReadableStream({
        async start(controller) {
          const lines = mockSummary.split('\n');
          for (const line of lines) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: line + '\n' })}\n\n`));
            await new Promise(resolve => setTimeout(resolve, 50));
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        },
      });

      return new Response(readableStream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }
  } catch (error: unknown) {
    console.error("Generate text summary error:", error);
    const body = await request.json();
    const { chapter, questions } = body;
    const mockSummary = generateMockTextSummary(chapter, questions);
    const encoder = new TextEncoder();
    
    const readableStream = new ReadableStream({
      async start(controller) {
        const lines = mockSummary.split('\n');
        for (const line of lines) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: line + '\n' })}\n\n`));
          await new Promise(resolve => setTimeout(resolve, 50));
        }
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }
}
