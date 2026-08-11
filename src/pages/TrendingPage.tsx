import { useEffect, useState } from "react";
import PostGrid from "../components/PostGrid";
import apiClient from "../api/client";
import type { GifContent } from "../types/api";

export default function TrendingPage() {
  const [posts, setPosts] = useState<GifContent[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  async function loadTrending() {
    try {
      setIsLoading(true);
      const result = await apiClient.getTrendingGifs();

      if (page === 1) {
        setPosts(result.gifs || []);
      } else {
        setPosts((prev) => [...prev, ...(result.gifs || [])]);
      }

      setHasMore(page < (result.pages || 1));
    } catch (error) {
      console.error("Failed to load trending:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadTrending();
  }, [page]);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white flex items-center space-x-2">
          <span className="text-2xl">🔥</span>
          <span>Trending GIFs</span>
        </h1>
      </div>

      <PostGrid posts={posts} isLoading={isLoading && page === 1} hasMore={hasMore} onLoadMore={() => setPage((p) => p + 1)} />
    </div>
  );
}
