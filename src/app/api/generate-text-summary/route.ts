import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

type Message = { role: "system" | "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, correctAnswer, chapter, questions } = body;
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
      // Multiple questions (from practice page)
      const questionsText = questions.map((q: any, i: number) => 
        `### 题目 ${i + 1}\n${q.content}\n\n**答案**: ${q.answer}\n**题型**: ${q.type}`
      ).join('\n\n');
      
      userMessage = `## 同类练习题目（共 ${questions.length} 道）
${questionsText}

## 所属章节
${chapter}

请对这 ${questions.length} 道同类练习题目进行综合总结，提炼核心知识点和解题方法。`;
    } else {
      // Single question (from wrong book)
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

    // Collect the full response for SSE streaming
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
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "生成总结失败";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
