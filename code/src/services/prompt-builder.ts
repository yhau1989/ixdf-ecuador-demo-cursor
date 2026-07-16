import type { GenerateOptions } from "@/types";

export function buildPrompt(options: GenerateOptions): string {
  return [
    `Write a LinkedIn post about "${options.topic}".`,
    `Target audience: ${options.audience}.`,
    `Tone: ${options.tone}.`,
    `Writing style: ${options.style}.`,
    `Length: ${options.length}.`,
  ].join("\n");
}
