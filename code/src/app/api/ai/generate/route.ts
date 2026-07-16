import { NextResponse } from "next/server";
import { Agent } from "@cursor/sdk";
import type { GenerateOptions } from "@/types";
import { buildGeneratePrompt } from "@/services/prompt-builder";

export async function POST(request: Request) {
  const apiKey = process.env.CURSOR_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "CURSOR_API_KEY is not configured" },
      { status: 500 },
    );
  }

  try {
    const options: GenerateOptions = await request.json();
    const prompt = buildGeneratePrompt(options);

    const result = await Agent.prompt(prompt, {
      apiKey,
      model: { id: process.env.CURSOR_MODEL_ID ?? "composer-2.5" },
      local: { cwd: process.cwd() },
    });

    if (result.status === "error") {
      return NextResponse.json(
        { error: "AI generation failed" },
        { status: 500 },
      );
    }

    return NextResponse.json({ content: result.result ?? "" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
