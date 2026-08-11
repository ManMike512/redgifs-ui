import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import PostGrid from "../components/PostGrid";
import apiClient from "../api/client";
import type { GifContent } from "../types/api";
import { Search } from "lucide-react";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [posts, setPosts] = useState<GifContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [activeTab, setActiveTab] = useState<"gif" | "image">("gif");

  useEffect(() => {
    async function performSearch() {
      if (!query) return;

      try {
        setIsLoading(true);
        const result = await apiClient.searchGifs(query, "trending", 40, page);

        if (page === 1) {
          setPosts(result.gifs || []);
        } else {
          setPosts((prev) => [...prev, ...(result.gifs || [])]);
        }

        setHasMore(page < (result.pages || 1));
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setIsLoading(false);
      }
    }

    performSearch();
  }, [query, page]);

  if (!query) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#252525] mb-4">
          <Search className="w-8 h-8 text-gray-600" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">What are you looking for?</h3>
        <p className="text-gray-400 mb-6">Use the search bar to find GIFs and images</p>
        <Link
          to="/niches"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-red-700 transition-all duration-300"
        >
          Browse Niches
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Search Results</h1>
        <p className="text-gray-400">
          "{query}" — {posts.length} results
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-[#1a1a1a] rounded-lg p-1 w-fit">
        <button
          onClick={() => setActiveTab("gif")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === "gif" ? "bg-purple-600 text-white shadow-lg" : "text-gray-400 hover:text-white hover:bg-[#252525]"
          }`}
        >
          GIFs
        </button>
        <button
          onClick={() => setActiveTab("image")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === "image" ? "bg-purple-600 text-white shadow-lg" : "text-gray-400 hover:text-white hover:bg-[#252525]"
          }`}
        >
          Images
        </button>
      </div>

      {/* Results */}
      <PostGrid posts={posts} isLoading={isLoading && page === 1} hasMore={hasMore} onLoadMore={() => setPage((p) => p + 1)} />
    </div>
  );
}
