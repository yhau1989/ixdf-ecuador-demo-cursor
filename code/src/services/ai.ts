import type { GenerateOptions } from "@/types";

export interface AIService {
  generate(options: GenerateOptions): Promise<string>;
  modify(content: string, action: string): Promise<string>;
}

async function fetchAI<T>(endpoint: string, body: unknown): Promise<T> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(
      (data as { error?: string }).error ?? `AI request failed (${res.status})`,
    );
  }

  return res.json() as Promise<T>;
}

const cursorService: AIService = {
  async generate(options) {
    const { content } = await fetchAI<{ content: string }>(
      "/api/ai/generate",
      options,
    );
    return content;
  },

  async modify(content, action) {
    const { content: modified } = await fetchAI<{ content: string }>(
      "/api/ai/modify",
      { content, action },
    );
    return modified;
  },
};

export const aiService: AIService = cursorService;
