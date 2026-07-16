"use client";

import { Heart, Clock, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { Post } from "@/types";

interface PostListProps {
  posts: Post[];
  onSelect: (post: Post) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  emptyIcon: React.ReactNode;
  emptyTitle: string;
  emptyDescription: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function PostList({
  posts,
  onSelect,
  onToggleFavorite,
  onDelete,
  emptyIcon,
  emptyTitle,
  emptyDescription,
}: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-20 text-center">
        <div className="mb-4 text-4xl">{emptyIcon}</div>
        <h3 className="mb-1 font-medium">{emptyTitle}</h3>
        <p className="max-w-xs text-sm text-muted-foreground">
          {emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="group cursor-pointer rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
            onClick={() => onSelect(post)}
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-semibold capitalize">
                {post.topic}
              </h3>
              <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(post.id);
                  }}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      post.isFavorite ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(post.id);
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
              {post.content.slice(0, 120)}...
            </p>

            <div className="flex items-center gap-3 text-xs text-muted-foreground/70">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatDate(post.createdAt)}
              </span>
              {post.isFavorite && (
                <span className="flex items-center gap-1 text-red-500">
                  <Heart className="h-3 w-3 fill-current" />
                  Favorited
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
