import { NextResponse } from "next/server";
import { Agent } from "@cursor/sdk";
import { buildModifyPrompt } from "@/services/prompt-builder";

export async function POST(request: Request) {
  const apiKey = process.env.CURSOR_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "CURSOR_API_KEY is not configured" },
      { status: 500 },
    );
  }

  try {
    const { content, action } = (await request.json()) as {
      content: string;
      action: string;
    };

    const prompt = buildModifyPrompt(content, action);

    const result = await Agent.prompt(prompt, {
      apiKey,
      model: { id: process.env.CURSOR_MODEL_ID ?? "composer-2.5" },
      local: { cwd: process.cwd() },
    });

    if (result.status === "error") {
      return NextResponse.json(
        { error: "AI modification failed" },
        { status: 500 },
      );
    }

    return NextResponse.json({ content: result.result ?? "" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
