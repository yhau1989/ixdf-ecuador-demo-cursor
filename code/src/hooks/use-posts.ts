"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";
import { STORAGE_KEYS } from "@/utils/storage";
import type { Post } from "@/types";

export function usePosts() {
  const [posts, setPosts] = useLocalStorage<Post[]>(STORAGE_KEYS.POSTS, []);

  const addPost = useCallback(
    (post: Post) => {
      setPosts((prev) => [post, ...prev]);
    },
    [setPosts]
  );

  const deletePost = useCallback(
    (id: string) => {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    },
    [setPosts]
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p))
      );
    },
    [setPosts]
  );

  const updatePostContent = useCallback(
    (id: string, content: string) => {
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, content } : p))
      );
    },
    [setPosts]
  );

  const favorites = posts.filter((p) => p.isFavorite);

  return { posts, favorites, addPost, deletePost, toggleFavorite, updatePostContent };
}
