import { useEffect, useState } from "react";
import { Heart, Eye, MessageCircle, ExternalLink, X } from "lucide-react";
import type { GifContent } from "../types/api";

interface PostCardProps {
  post: GifContent;
}

export default function PostCard({ post }: PostCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Live API uses 'thumbnail' in urls, not thumb/thumb1080
  const thumbnail = post.urls.thumbnail || post.urls.poster || "";
  const previewImage = thumbnail || post.preview || "";
  const modalVideoUrl = post.urls.hd || post.urls.sd || post.urls.silent || "";
  const hasVideo = !!modalVideoUrl;
  const watchUrl = `https://www.redgifs.com/watch/${post.id}`;
  const mediaWidth = post.width && post.width > 0 ? post.width : 1;
  const mediaHeight = post.height && post.height > 0 ? post.height : 1;
  const mediaAspectRatio = `${mediaWidth} / ${mediaHeight}`;

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      <button
        type="button"
        className="group block w-full text-left bg-[#1a1a1a] rounded-lg overflow-hidden transition-all duration-300 hover:bg-[#2d2d2d] hover:scale-105 hover:shadow-xl hover:shadow-purple-900/20"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Media Container */}
        <div className="relative bg-[#0f0f0f] overflow-hidden" style={{ aspectRatio: mediaAspectRatio }}>
          {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-[#252525]" />}

          {previewImage ? (
            <img
              src={previewImage}
              alt={post.title}
              className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)}
            />
          ) : (
            <div className="w-full h-full bg-[#0f0f0f]" />
          )}

          {post.nsfw && (
            <div className="absolute top-2 right-2 px-2 py-0.5 bg-red-600 text-white text-xs font-medium rounded shadow-lg">
              18+
            </div>
          )}

          {post.duration > 0 && (
            <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/70 text-white text-xs rounded">{post.duration}s</div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
            <ExternalLink className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="p-3 space-y-2">
          <h3 className="text-sm font-medium text-white line-clamp-2 group-hover:text-purple-400 transition-colors min-h-[2.5rem]">
            {post.title || post.description || post.userName || "Untitled"}
          </h3>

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
      </button>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] bg-[#121212] rounded-xl border border-[#2f2f2f] overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-black">
              {hasVideo ? (
                <video
                  key={modalVideoUrl}
                  src={modalVideoUrl}
                  poster={previewImage}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full max-h-[75vh] object-contain"
                />
              ) : previewImage ? (
                <img src={previewImage} alt={post.title} className="w-full max-h-[75vh] object-contain" />
              ) : (
                <div className="w-full h-[50vh] bg-[#0f0f0f]" />
              )}
            </div>

            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-white font-medium truncate">
                  {post.title || post.description || post.userName || "Untitled"}
                </h3>
              </div>
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Open External
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
