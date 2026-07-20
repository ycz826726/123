import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

type Message = { role: "system" | "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  try {
    const { question, correctAnswer, studentSummary } = await request.json();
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

    // Collect the full response for SSE streaming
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
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "AI 分析服务暂时不可用" },
      { status: 500 }
    );
  }
}
