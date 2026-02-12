import { NextRequest, NextResponse } from "next/server";
import { genai, MODEL_ID } from "@/lib/gemini";
import { INTERVIEWER_SYSTEM_PROMPT, EVALUATOR_SYSTEM_PROMPT } from "@/lib/prompts";
import type { ChatRequest, ChatResponse, EvaluateResponse, Message } from "@/lib/types";

function buildContents(messages: Message[]) {
  return messages.map((m) => ({
    role: m.role === "user" ? ("user" as const) : ("model" as const),
    parts: [{ text: m.content }],
  }));
}

async function handleChat(messages: Message[], questionCount: number): Promise<ChatResponse> {
  const contents = messages.length === 0
    ? [{ role: "user" as const, parts: [{ text: "面接を始めてください。まず挨拶と自己紹介の依頼をお願いします。" }] }]
    : buildContents(messages);

  const response = await genai.models.generateContent({
    model: MODEL_ID,
    config: {
      systemInstruction: INTERVIEWER_SYSTEM_PROMPT + `\n\n現在${questionCount}問目です。`,
      responseMimeType: "application/json",
    },
    contents,
  });

  const text = response.text ?? "";
  try {
    return JSON.parse(text) as ChatResponse;
  } catch {
    return { reply: text, shouldEnd: false };
  }
}

async function handleEvaluate(messages: Message[]): Promise<EvaluateResponse> {
  const transcript = messages
    .map((m) => `${m.role === "user" ? "候補者" : "面接官"}: ${m.content}`)
    .join("\n");

  const response = await genai.models.generateContent({
    model: MODEL_ID,
    config: {
      systemInstruction: EVALUATOR_SYSTEM_PROMPT,
      responseMimeType: "application/json",
    },
    contents: [{ role: "user", parts: [{ text: transcript }] }],
  });

  const text = response.text ?? "";
  try {
    return { evaluation: JSON.parse(text) };
  } catch {
    return {
      evaluation: {
        overallScore: 0,
        categories: [],
        strengths: [],
        improvements: [],
        summary: "評価の生成に失敗しました。",
      },
    };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ChatRequest;

    if (body.action === "evaluate") {
      const result = await handleEvaluate(body.messages);
      return NextResponse.json(result);
    }

    const result = await handleChat(body.messages, body.questionCount ?? 1);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Interview API error:", error);
    return NextResponse.json(
      { error: "面接処理中にエラーが発生しました。" },
      { status: 500 }
    );
  }
}
