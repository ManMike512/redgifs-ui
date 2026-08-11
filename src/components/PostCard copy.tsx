import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Eye, MessageCircle, ExternalLink } from "lucide-react";
import type { GifContent } from "../types/api";

interface PostCardProps {
  post: GifContent;
}

export default function PostCard({ post }: PostCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Live API uses 'thumbnail' in urls, not thumb/thumb1080
  const thumbnail = post.urls.thumbnail || post.urls.poster || "";
  // Video sources: prefer hd > sd > silent (silent gif)
  const videoUrl = post.urls.hd || post.urls.sd || post.urls.silent || "";
  const isVideo = !!videoUrl && (post.type === "gif" || !post.urls.thumbnail);

  return (
    <Link
      to={`/post/${post.id}`}
      className="group block bg-[#1a1a1a] rounded-lg overflow-hidden transition-all duration-300 hover:bg-[#2d2d2d] hover:scale-105 hover:shadow-xl hover:shadow-purple-900/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Media Container */}
      <div className="relative aspect-square bg-[#0f0f0f] overflow-hidden">
        {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-[#252525]" />}

        {isVideo ? (
          <video
            src={videoUrl}
            poster={thumbnail}
            className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            muted
            loop
            playsInline
            autoPlay={isHovered}
            onPause={(e) => e.currentTarget.play().catch(() => {})}
            onLoadStart={() => setImageLoaded(true)}
          />
        ) : (
          <img
            src={thumbnail || post.preview || ""}
            alt={post.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)}
          />
        )}

        {/* NSFW Badge */}
        {post.nsfw && (
          <div className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 text-white text-xs font-medium rounded shadow-lg">
            18+
          </div>
        )}

        {/* Duration badge for videos */}
        {post.duration > 0 && (
          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/70 text-white text-xs rounded">{post.duration}s</div>
        )}

        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
            <ExternalLink className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 space-y-2">
        {/* Title */}
        <h3 className="text-sm font-medium text-white line-clamp-2 group-hover:text-purple-400 transition-colors min-h-[2.5rem]">
          {post.title || post.description || post.userName || "Untitled"}
        </h3>

        {/* Author — flat userName/verified from live API */}
        <div className="flex items-center space-x-2 text-xs text-gray-400">
          <span className="font-medium truncate">{post.userName}</span>
          {post.verified && (
            <svg className="w-3 h-3 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center space-x-1">
            <Heart className="w-3 h-3" />
            <span>{formatNumber(post.likes)}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>{formatNumber(post.views)}</span>
          </span>
          <span className="flex items-center space-x-1">
            <MessageCircle className="w-3 h-3" />
            <span>{post.comments}</span>
          </span>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-1.5 py-0.5 bg-[#252525] text-gray-400 text-xs rounded">
                {tag}
              </span>
            ))}
            {post.tags.length > 3 && <span className="px-1.5 py-0.5 text-gray-500 text-xs">+{post.tags.length - 3}</span>}
          </div>
        )}
      </div>
    </Link>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
