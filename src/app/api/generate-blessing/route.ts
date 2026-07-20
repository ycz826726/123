import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

type Message = { role: "system" | "user" | "assistant"; content: string };

export async function POST(request: NextRequest) {
  try {
    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const systemPrompt = `你是一位温暖的导师，正在鼓励即将参加 CMC（全国高等数学竞赛）的大学生。
请写一段简短、真挚、有力量的祝福语，送给正在备考 CMC 的学子们。
要求：
- 50-100字左右
- 真诚、有温度，不要空洞的鸡汤
- 可以结合数学之美、坚持的力量、青春的意义等元素
- 结尾可以有一句朗朗上口的寄语`;

    const messages: Message[] = [
      { role: "system", content: systemPrompt },
      { role: "user", content: "请给 CMC 考生写一段祝福语" },
    ];

    const stream = client.stream(messages, {
      model: "doubao-seed-2-0-mini-260215",
      temperature: 0.8,
    });

    let blessing = "";
    for await (const chunk of stream) {
      if (chunk.content) {
        blessing += chunk.content.toString();
      }
    }

    return NextResponse.json({ blessing });
  } catch (error) {
    console.error("Generate blessing error:", error);
    return NextResponse.json(
      { error: "生成祝福语失败" },
      { status: 500 }
    );
  }
}
