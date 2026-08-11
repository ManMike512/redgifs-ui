import type { GifContent } from "../types/api";
import PostCard from "./PostCard";

interface PostGridProps {
  posts: GifContent[];
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

export default function PostGrid({ posts, isLoading, hasMore, onLoadMore }: PostGridProps) {
  if (posts.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
        <p className="text-lg font-medium">No GIFs found</p>
        <p className="text-sm mt-1">Try a different search or browse trending content</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Grid of posts */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Loading indicator */}
      {isLoading && (
        <div className="flex justify-center py-8">
          <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full"></div>
        </div>
      )}

      {/* Load more button */}
      {hasMore && !isLoading && onLoadMore && (
        <div className="flex justify-center pt-4">
          <button
            onClick={onLoadMore}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-red-600 text-white text-sm font-medium rounded-lg hover:from-purple-700 hover:to-red-700 transition-all duration-300 shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 active:scale-95"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
