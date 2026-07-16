"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PostList } from "@/features/history/post-list";
import { usePosts } from "@/hooks/use-posts";
import type { Post } from "@/types";

export default function HistoryPage() {
  const { posts, toggleFavorite, deletePost } = usePosts();
  const router = useRouter();

  const handleSelect = (post: Post) => {
    toast.info(`Loaded: "${post.topic}"`);
    router.push("/dashboard");
  };

  const handleDelete = (id: string) => {
    deletePost(id);
    toast.success("Post deleted");
  };

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Post History</h2>
        <p className="text-sm text-muted-foreground">
          All your generated posts, most recent first.
        </p>
      </div>

      <PostList
        posts={posts}
        onSelect={handleSelect}
        onToggleFavorite={handleToggleFavorite}
        onDelete={handleDelete}
        emptyIcon="📝"
        emptyTitle="No posts yet"
        emptyDescription="Generate your first LinkedIn post and it will appear here automatically."
      />
    </div>
  );
}
