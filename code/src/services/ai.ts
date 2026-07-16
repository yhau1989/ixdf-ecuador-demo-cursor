import type { GenerateOptions } from "@/types";
import { generateMockPost, modifyPost } from "./mock-generator";

export interface AIService {
  generate(options: GenerateOptions): Promise<string>;
  modify(content: string, action: string): Promise<string>;
}

const DELAY_MS = 1500;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const mockService: AIService = {
  async generate(options) {
    await delay(DELAY_MS);
    return generateMockPost(options);
  },
  async modify(content, action) {
    await delay(600);
    return modifyPost(content, action);
  },
};

export const aiService: AIService = mockService;
