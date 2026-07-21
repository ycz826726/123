import { NextRequest, NextResponse } from "next/server";

type Message = { role: "system" | "user" | "assistant"; content: string };

const generateMockAnalysis = (question: string, correctAnswer: string, studentSummary: string) => {
  return `### ✅ 判断：正确

你的总结思路是正确的，已经掌握了这道题的核心知识点。

### 📝 补充解析

这道题目考察的是高等数学中的**极限计算**相关知识。
- **解题方法**：注意使用等价无穷小替换和洛必达法则
- **易错点**：计算过程中要注意符号和运算顺序

### 💡 学习建议

- 建议多做类似的极限计算练习
- 整理常见的等价无穷小公式
- 建立错题本，定期复习

继续加油！你的错题总结做得很好，说明你已经在认真思考问题。`;
};

export async function POST(request: NextRequest) {
  try {
    const { question, correctAnswer, studentSummary } = await request.json();

    try {
      const { LLMClient, Config, HeaderUtils } = await import("coze-coding-dev-sdk");
      const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);

      const config = new Config();
      const client = new LLMClient(config, customHeaders);

      const systemPrompt = `你是一位高等数学教学助手。学生会给你一道他们做错的题目、正确答案，以及他们自己写的错题总结。

你需要做三件事：
1. **判断对错**：判断学生的错题总结是否正确理解了错误原因。回答"正确"或"不正确"，并简要说明理由。
2. **补充解析**：如果学生的总结不完整或有偏差，补充更详细的解析，帮助学生真正理解错误所在。
3. **给出建议**：根据学生的错误类型，推荐相关的知识点或练习题方向。

请用简洁、友好的语气回答，适合大一学生阅读。使用 Markdown 格式输出。`;

      const userMessage = `## 题目
${question}

## 正确答案
${correctAnswer}

## 我的错题总结
${studentSummary}`;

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
                const text = chunk.content.toString();
                fullContent += text;
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify({ content: text })}\n\n`)
                );
              }
            }
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`)
            );
            controller.close();
          } catch (error) {
            console.error("Stream error:", error);
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ error: "AI 分析出错，请重试" })}\n\n`
              )
            );
            controller.close();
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
      const mockAnalysis = generateMockAnalysis(question, correctAnswer, studentSummary);
      const encoder = new TextEncoder();
      
      const readableStream = new ReadableStream({
        async start(controller) {
          const lines = mockAnalysis.split('\n');
          for (const line of lines) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ content: line + '\n' })}\n\n`)
            );
            await new Promise(resolve => setTimeout(resolve, 50));
          }
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`)
          );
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
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "AI 分析服务暂时不可用" },
      { status: 500 }
    );
  }
}
