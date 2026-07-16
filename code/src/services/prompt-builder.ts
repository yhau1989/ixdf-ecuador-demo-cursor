import type { GenerateOptions } from "@/types";

const LENGTH_GUIDE: Record<string, string> = {
  short: "3-5 paragraphs, under 150 words",
  medium: "5-8 paragraphs, around 200-300 words",
  long: "8-12 paragraphs, around 400-500 words",
};

export function buildGeneratePrompt(options: GenerateOptions): string {
  return [
    "You are an expert LinkedIn content writer.",
    "Generate a LinkedIn post with the following specifications:",
    "",
    `Topic: "${options.topic}"`,
    `Target audience: ${options.audience}`,
    `Tone: ${options.tone}`,
    `Writing style: ${options.style}`,
    `Length: ${LENGTH_GUIDE[options.length] ?? options.length}`,
    "",
    "Rules:",
    "- Return ONLY the post text. No titles, no markdown, no quotes around it.",
    "- Use line breaks for readability (LinkedIn style).",
    "- Include a call-to-action at the end when appropriate.",
    "- Do NOT include hashtags unless the topic specifically calls for them.",
    "- Write in English.",
  ].join("\n");
}

export function buildModifyPrompt(content: string, action: string): string {
  const actionInstructions: Record<string, string> = {
    expand:
      "Expand the post with more detail, examples, or insights. Keep the same voice and structure.",
    shorten:
      "Shorten the post to roughly half its length. Keep the core message and most impactful lines.",
    "more-professional":
      "Rewrite the post in a more professional and formal tone. Remove slang, emojis, and casual language.",
    "more-friendly":
      "Rewrite the post in a warmer, more friendly and approachable tone. Add personality.",
    "more-technical":
      "Add more technical depth and specific details. Include concrete examples or data points.",
    "add-emojis":
      "Add relevant emojis throughout the post to make it more engaging. Don't overdo it.",
    "remove-emojis": "Remove all emojis from the post.",
  };

  return [
    "You are an expert LinkedIn content editor.",
    `Apply the following modification: ${actionInstructions[action] ?? action}`,
    "",
    "Original post:",
    "---",
    content,
    "---",
    "",
    "Rules:",
    "- Return ONLY the modified post text. No explanations, no markdown, no quotes.",
    "- Preserve the overall message and intent of the original post.",
  ].join("\n");
}
