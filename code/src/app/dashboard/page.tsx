"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";
import { GeneratorForm } from "@/features/generator/generator-form";
import { PostDisplay } from "@/features/generator/post-display";
import { usePosts } from "@/hooks/use-posts";
import { useTheme } from "@/hooks/use-theme";
import { aiService } from "@/services/ai";
import type { GenerateOptions, Post } from "@/types";

export default function GeneratePage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [lastOptions, setLastOptions] = useState<GenerateOptions | null>(null);
  const { addPost, toggleFavorite, updatePostContent, deletePost, posts } =
    usePosts();
  const { preferences } = useTheme();

  const handleGenerate = useCallback(
    async (options: GenerateOptions) => {
      setIsGenerating(true);
      setLastOptions(options);
      setCurrentPost(null);

      try {
        const content = await aiService.generate(options);

        const post: Post = {
          id: crypto.randomUUID(),
          topic: options.topic,
          content,
          tone: options.tone,
          audience: options.audience,
          style: options.style,
          length: options.length,
          createdAt: new Date().toISOString(),
          isFavorite: false,
        };

        setCurrentPost(post);
        addPost(post);
        toast.success("Post generated successfully");
      } catch {
        toast.error("Failed to generate post");
      } finally {
        setIsGenerating(false);
      }
    },
    [addPost]
  );

  const handleRegenerate = useCallback(() => {
    if (lastOptions) handleGenerate(lastOptions);
  }, [lastOptions, handleGenerate]);

  const handleCopy = useCallback(() => {
    if (currentPost) {
      navigator.clipboard.writeText(currentPost.content);
      toast.success("Copied to clipboard");
    }
  }, [currentPost]);

  const handleToggleFavorite = useCallback(() => {
    if (currentPost) {
      toggleFavorite(currentPost.id);
      setCurrentPost((prev) =>
        prev ? { ...prev, isFavorite: !prev.isFavorite } : null
      );
      toast.success(
        currentPost.isFavorite ? "Removed from favorites" : "Added to favorites"
      );
    }
  }, [currentPost, toggleFavorite]);

  const handleDelete = useCallback(() => {
    if (currentPost) {
      deletePost(currentPost.id);
      setCurrentPost(null);
      toast.success("Post deleted");
    }
  }, [currentPost, deletePost]);

  const handleModify = useCallback(
    async (action: string) => {
      if (!currentPost) return;

      const modified = await aiService.modify(currentPost.content, action);
      setCurrentPost((prev) => (prev ? { ...prev, content: modified } : null));
      updatePostContent(currentPost.id, modified);
      toast.success("Post updated");
    },
    [currentPost, updatePostContent]
  );

  const freshPost = currentPost
    ? posts.find((p) => p.id === currentPost.id) ?? currentPost
    : null;

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[380px_1fr]">
      <div>
        <GeneratorForm
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
        />
      </div>
      <div>
        <PostDisplay
          content={currentPost?.content ?? null}
          isLoading={isGenerating}
          isFavorite={freshPost?.isFavorite ?? false}
          animationSpeed={preferences.animationSpeed}
          onCopy={handleCopy}
          onToggleFavorite={handleToggleFavorite}
          onDelete={handleDelete}
          onRegenerate={handleRegenerate}
          onModify={handleModify}
        />
      </div>
    </div>
  );
}
