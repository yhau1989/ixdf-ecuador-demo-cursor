export interface Post {
  id: string;
  topic: string;
  content: string;
  tone: Tone;
  audience: Audience;
  style: WritingStyle;
  length: PostLength;
  createdAt: string;
  isFavorite: boolean;
}

export type Tone = "professional" | "casual" | "inspirational" | "educational";
export type Audience = "developers" | "designers" | "managers" | "general";
export type WritingStyle = "storytelling" | "listicle" | "opinion" | "how-to";
export type PostLength = "short" | "medium" | "long";

export interface GenerateOptions {
  topic: string;
  audience: Audience;
  tone: Tone;
  style: WritingStyle;
  length: PostLength;
}

export interface UserPreferences {
  darkMode: boolean;
  animationSpeed: "slow" | "normal" | "fast";
}

export const TONE_LABELS: Record<Tone, string> = {
  professional: "Professional",
  casual: "Casual",
  inspirational: "Inspirational",
  educational: "Educational",
};

export const AUDIENCE_LABELS: Record<Audience, string> = {
  developers: "Developers",
  designers: "Designers",
  managers: "Managers",
  general: "General",
};

export const STYLE_LABELS: Record<WritingStyle, string> = {
  storytelling: "Storytelling",
  listicle: "Listicle",
  opinion: "Opinion",
  "how-to": "How-to",
};

export const LENGTH_LABELS: Record<PostLength, string> = {
  short: "Short",
  medium: "Medium",
  long: "Long",
};
