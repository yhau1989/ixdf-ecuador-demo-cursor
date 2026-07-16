"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useCallback } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AUDIENCE_LABELS,
  TONE_LABELS,
  STYLE_LABELS,
  LENGTH_LABELS,
} from "@/types";
import type { GenerateOptions } from "@/types";

const schema = z.object({
  topic: z.string().min(2, "Enter a topic"),
  audience: z.enum(["developers", "designers", "managers", "general"]),
  tone: z.enum(["professional", "casual", "inspirational", "educational"]),
  style: z.enum(["storytelling", "listicle", "opinion", "how-to"]),
  length: z.enum(["short", "medium", "long"]),
});

interface GeneratorFormProps {
  onGenerate: (options: GenerateOptions) => void;
  isGenerating: boolean;
}

export function GeneratorForm({ onGenerate, isGenerating }: GeneratorFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GenerateOptions>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic: "",
      audience: "developers",
      tone: "professional",
      style: "storytelling",
      length: "medium",
    },
  });

  const submitForm = useCallback(() => {
    handleSubmit(onGenerate)();
  }, [handleSubmit, onGenerate]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !isGenerating) {
        e.preventDefault();
        submitForm();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isGenerating, submitForm]);

  return (
    <form
      onSubmit={handleSubmit(onGenerate)}
      className="space-y-5 rounded-2xl border border-border bg-card p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="topic">Topic</Label>
        <Input
          id="topic"
          placeholder="e.g. Remote work, React, Career Growth..."
          {...register("topic")}
          className={errors.topic ? "border-destructive" : ""}
        />
        {errors.topic && (
          <p className="text-xs text-destructive">{errors.topic.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Audience</Label>
          <Select
            value={watch("audience")}
            onValueChange={(v) =>
              setValue("audience", v as GenerateOptions["audience"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(AUDIENCE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Tone</Label>
          <Select
            value={watch("tone")}
            onValueChange={(v) =>
              setValue("tone", v as GenerateOptions["tone"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(TONE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Writing Style</Label>
          <Select
            value={watch("style")}
            onValueChange={(v) =>
              setValue("style", v as GenerateOptions["style"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(STYLE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Length</Label>
          <Select
            value={watch("length")}
            onValueChange={(v) =>
              setValue("length", v as GenerateOptions["length"])
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(LENGTH_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isGenerating}
        className="w-full gap-2 bg-[#4F46E5] text-white hover:bg-[#4338CA]"
      >
        {isGenerating ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate Post
          </>
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground/60">
        Press <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">Ctrl</kbd> + <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd> to generate
      </p>
    </form>
  );
}
