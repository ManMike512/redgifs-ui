import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import apiClient from "../api/client";
import type { GifContent } from "../types/api";
import { ArrowLeft, Heart, Eye, MessageCircle, Share2, ExternalLink, Calendar } from "lucide-react";

export default function PostDetailPage() {
  const postId = useParams<{ id: string }>().id || "";
  const [post, setPost] = useState<GifContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPost() {
      if (!postId) return;

      try {
        setIsLoading(true);
        const result = await apiClient.getGif(postId);
        setPost(result.gif);
        setError(null);
      } catch (err) {
        console.error("Failed to load post:", err);
        setError("Failed to load this GIF. It may have been removed.");
      } finally {
        setIsLoading(false);
      }
    }

    loadPost();
  }, [postId]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-900/30 mb-4">
          <span className="text-4xl">⚠️</span>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Post Not Found</h3>
        <p className="text-gray-400 mb-6">{error || "This post could not be loaded."}</p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-red-700 transition-all duration-300"
        >
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Link to="/" className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6 group">
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
        <span>Back</span>
      </Link>

      <div className="bg-[#1a1a1a] rounded-xl border border-[#333333] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {/* Media Section */}
          <div className="lg:col-span-2 bg-[#0f0f0f]">
            {post.urls.hd || post.urls.sd ? (
              <video controls autoPlay loop muted className="w-full max-h-[80vh] object-contain bg-black">
                <source src={post.urls.hd || post.urls.sd} type="video/mp4" />
              </video>
            ) : post.urls.thumbnail ? (
              <img src={post.urls.thumbnail} alt={post.title} className="w-full max-h-[80vh] object-contain bg-black" />
            ) : (
              <div className="w-full aspect-square bg-[#0f0f0f] flex items-center justify-center">
                <span className="text-6xl">🎬</span>
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="p-6 space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-2xl font-bold text-white mb-2">
                {post.title || post.description || post.userName || "Untitled"}
              </h1>
              {post.description && <p className="text-gray-400 text-sm">{post.description}</p>}
            </div>

            {/* Author */}
            <div className="flex items-center space-x-3 p-3 bg-[#252525] rounded-lg">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                {(post.userName || "U").charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">{post.userName}</p>
                <p className="text-xs text-gray-400">Creator</p>
              </div>
              {post.verified && (
                <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#252525] rounded-lg p-3 text-center">
                <Heart className="w-5 h-5 text-red-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{formatNumber(post.likes)}</p>
                <p className="text-xs text-gray-400">Likes</p>
              </div>
              <div className="bg-[#252525] rounded-lg p-3 text-center">
                <Eye className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{formatNumber(post.views)}</p>
                <p className="text-xs text-gray-400">Views</p>
              </div>
              <div className="bg-[#252525] rounded-lg p-3 text-center">
                <MessageCircle className="w-5 h-5 text-green-500 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{post.comments}</p>
                <p className="text-xs text-gray-400">Comments</p>
              </div>
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-300 mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/search?q=${encodeURIComponent(tag)}`}
                      className="px-3 py-1 bg-[#252525] text-gray-300 text-sm rounded-md hover:bg-purple-600/30 hover:text-purple-300 transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Meta */}
            <div className="space-y-2 text-sm text-gray-400">
              {post.createdAt && (
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              )}
              {post.duration > 0 && (
                <div className="flex items-center space-x-2">
                  <span>Duration: {post.duration}s</span>
                </div>
              )}
              {post.nsfw && (
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 bg-red-600 text-white text-xs rounded">18+</span>
                  <span>NSFW</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <a
                href={post.urls.hd || post.urls.sd || `https://redgifs.com/watch/${post.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-red-700 transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View on RedGifs
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`https://redgifs.com/watch/${post.id}`);
                  alert("Link copied to clipboard!");
                }}
                className="flex items-center justify-center w-full px-4 py-2.5 bg-[#252525] text-white font-medium rounded-lg hover:bg-[#2d2d2d] transition-colors"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
