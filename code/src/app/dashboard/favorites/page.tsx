"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { PostList } from "@/features/history/post-list";
import { usePosts } from "@/hooks/use-posts";
import type { Post } from "@/types";

export default function FavoritesPage() {
  const { favorites, toggleFavorite, deletePost } = usePosts();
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
        <h2 className="text-lg font-semibold">Favorites</h2>
        <p className="text-sm text-muted-foreground">
          Your saved posts, ready to reuse.
        </p>
      </div>

      <PostList
        posts={favorites}
        onSelect={handleSelect}
        onToggleFavorite={handleToggleFavorite}
        onDelete={handleDelete}
        emptyIcon="❤️"
        emptyTitle="No favorites yet"
        emptyDescription="Click the heart icon on any post to save it to your favorites collection."
      />
    </div>
  );
}
