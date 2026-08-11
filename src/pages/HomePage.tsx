import { useEffect, useState } from 'react';
import PostGrid from '../components/PostGrid';
import apiClient from '../api/client';
import type { GifContent } from '../types/api';

export default function HomePage() {
  const [trendingGifs, setTrendingGifs] = useState<GifContent[]>([]);
  const [trendingImages, setTrendingImages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadTrending() {
      try {
        setIsLoading(true);
        const gifsResult = await apiClient.getTrendingGifs();
        const imagesResult = await apiClient.getTrendingImages();
        
        setTrendingGifs(gifsResult.gifs || []);
        setTrendingImages(imagesResult.gifs || []);
      } catch (error) {
        console.error('Failed to load trending content:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadTrending();
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative py-16 px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-red-900/20" />
        <div className="relative space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Discover Amazing GIFs
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Browse through thousands of trending GIFs and images from creators around the world
          </p>
        </div>
      </section>

      {/* Trending GIFs */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center space-x-2">
            <span className="w-2 h-8 bg-gradient-to-b from-red-500 to-purple-500 rounded-full" />
            <span>Trending Now</span>
          </h2>
        </div>
        <PostGrid posts={trendingGifs} isLoading={isLoading} />
      </section>

      {/* Trending Images */}
      {trendingImages.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center space-x-2">
              <span className="w-2 h-8 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full" />
              <span>Trending Images</span>
            </h2>
          </div>
          <PostGrid posts={trendingImages as any} isLoading={false} />
        </section>
      )}
    </div>
  );
}
