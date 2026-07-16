"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { PostActions } from "./post-actions";

interface PostDisplayProps {
  content: string | null;
  isLoading: boolean;
  isFavorite: boolean;
  animationSpeed: "slow" | "normal" | "fast";
  onCopy: () => void;
  onToggleFavorite: () => void;
  onDelete: () => void;
  onRegenerate: () => void;
  onModify: (action: string) => void;
}

const SPEED_MAP = { slow: 30, normal: 15, fast: 5 };

export function PostDisplay({
  content,
  isLoading,
  isFavorite,
  animationSpeed,
  onCopy,
  onToggleFavorite,
  onDelete,
  onRegenerate,
  onModify,
}: PostDisplayProps) {
  const [displayed, setDisplayed] = useState("");
  const [streaming, setStreaming] = useState(false);

  useEffect(() => {
    if (!content) {
      setDisplayed("");
      return;
    }

    setStreaming(true);
    setDisplayed("");

    const speed = SPEED_MAP[animationSpeed];
    let i = 0;

    const interval = setInterval(() => {
      i++;
      setDisplayed(content.slice(0, i));
      if (i >= content.length) {
        clearInterval(interval);
        setStreaming(false);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [content, animationSpeed]);

  if (isLoading) {
    return (
      <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    );
  }

  if (!content) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
        <div className="mb-4 text-4xl">✍️</div>
        <h3 className="mb-1 font-medium">No post generated yet</h3>
        <p className="text-sm text-muted-foreground">
          Fill in the form and click Generate Post to get started.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 rounded-2xl border border-border bg-card p-6"
    >
      <div className="whitespace-pre-wrap text-sm leading-relaxed">
        {displayed}
        {streaming && (
          <span className="inline-block h-4 w-0.5 animate-pulse bg-[#4F46E5] ml-0.5" />
        )}
      </div>

      {!streaming && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <PostActions
            isFavorite={isFavorite}
            onCopy={onCopy}
            onToggleFavorite={onToggleFavorite}
            onDelete={onDelete}
            onRegenerate={onRegenerate}
            onModify={onModify}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
