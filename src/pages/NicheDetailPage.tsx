import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import PostGrid from "../components/PostGrid";
import apiClient from "../api/client";
import type { GifContent, NicheInfo } from "../types/api";
import { ArrowLeft, Users, Image, Info, Shield } from "lucide-react";

export default function NicheDetailPage() {
  const { id } = useParams<{ id: string }>();
  const nicheId = id || "";
  const [niche, setNiche] = useState<NicheInfo | null>(null);
  const [posts, setPosts] = useState<GifContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sortBy, setSortBy] = useState("trending");

  useEffect(() => {
    async function loadNiche() {
      const nicheId = id;
      if (!nicheId) return;

      try {
        setIsLoading(true);

        // Get niche details (we use search_niches with niche ID to get detailed info)
        const result = await apiClient.getNicheGifs(nicheId, sortBy, 40, page);
        const allPosts = page === 1 ? result.gifs : [...posts, ...(result.gifs || [])];
        setPosts(allPosts);
        setHasMore(result.page < result.pages || false);

        // Fetch basic niche info - we don't have a dedicated endpoint, so we'll infer
        setNiche({
          id: nicheId,
          name: nicheId.charAt(0).toUpperCase() + nicheId.slice(1).replace(/_/g, " "),
          description: "",
          thumbnail: "",
          cover: "",
          owner: "",
          rules: "",
          subscribers: 0,
          gifs: 0,
        });
      } catch (error) {
        console.error("Failed to load niche:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadNiche();
  }, [id, page]);

  useEffect(() => {
    if (!nicheId) return;

    async function reloadWithSort() {
      try {
        setIsLoading(true);
        setPage(1);
        const result = await apiClient.getNicheGifs(nicheId, sortBy, 40, 1);
        setPosts(result.gifs || []);
        setHasMore(result.page < result.pages || false);
      } catch (error) {
        console.error("Failed to reload niche:", error);
      } finally {
        setIsLoading(false);
      }
    }

    reloadWithSort();
  }, [sortBy]);

  return (
    <div className="space-y-8">
      {/* Back button */}
      <Link to="/niches" className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group">
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
        <span>Back to Niches</span>
      </Link>

      {/* Niche Header */}
      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white capitalize">{niche?.name}</h1>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
              <span className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{formatNumber(niche?.subscribers || 0)} subscribers</span>
              </span>
              <span className="flex items-center space-x-1">
                <Image className="w-4 h-4" />
                <span>{formatNumber(niche?.gifs || 0)} GIFs</span>
              </span>
            </div>
          </div>

          {/* Sort options */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-[#252525] border border-[#333333] rounded-lg text-white focus:outline-none focus:border-purple-500 appearance-none cursor-pointer"
            style={{ backgroundImage: "none" }}
          >
            <option value="trending">Trending</option>
            <option value="latest">Latest</option>
            <option value="best">Best</option>
            <option value="hot">Hot</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>

        {/* Additional info */}
        {niche?.description && (
          <div className="mt-4 pt-4 border-t border-[#333333]">
            <div className="flex items-start space-x-2">
              <Info className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <p className="text-gray-400 text-sm">{niche.description}</p>
            </div>
          </div>
        )}

        {niche?.rules && (
          <div className="mt-4 pt-4 border-t border-[#333333]">
            <div className="flex items-start space-x-2">
              <Shield className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white text-sm font-medium mb-1">Rules:</p>
                <p className="text-gray-400 text-sm whitespace-pre-line">{niche.rules}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Posts Grid */}
      <PostGrid posts={posts} isLoading={isLoading} hasMore={hasMore} onLoadMore={() => setPage((p) => p + 1)} />
    </div>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
