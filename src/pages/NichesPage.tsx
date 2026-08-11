import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';
import type { NicheBriefInfo } from '../types/api';
import { Search, ArrowUpDown, ChevronDown, Filter, Users, Image } from 'lucide-react';

interface SortOption {
  value: string;
  label: string;
}

export default function NichesPage() {
  const [niches, setNiches] = useState<NicheBriefInfo[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSort, setSelectedSort] = useState('posts');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const sortOptions: SortOption[] = [
    { value: 'posts', label: 'Most Posts' },
    { value: 'subscribers', label: 'Most Subscribers' },
    { value: 'best_match', label: 'Best Match' },
    { value: 'alphabetical_asc', label: 'A-Z' },
    { value: 'alphabetical_desc', label: 'Z-A' },
  ];

  async function loadNiches(search = '', pageNum = 1, sort = selectedSort) {
    try {
      setIsLoading(pageNum === 1);
      const result = await apiClient.searchNiches(
        search || '*',
        sort,
        40,
        pageNum
      );
      
      setNiches(prev => pageNum === 1 ? result.niches : [...prev, ...result.niches]);
      setHasMore(pageNum < (result.info?.pages || 1));
    } catch (error) {
      console.error('Failed to load niches:', error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadNiches();
  }, [selectedSort]);

  const handleSearch = () => {
    setPage(1);
    loadNiches(searchQuery, 1);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Browse Niches</h1>
        <p className="text-gray-400">Explore curated collections by topic</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-[#1a1a1a] rounded-xl p-4 border border-[#333333]">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search niches..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#252525] border border-[#333333] rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="w-full md:w-auto flex items-center justify-between px-4 py-2.5 bg-[#252525] border border-[#333333] rounded-lg text-white hover:bg-[#2d2d2d] transition-colors"
            >
              <span className="flex items-center space-x-2">
                <ArrowUpDown className="w-4 h-4" />
                <span>{sortOptions.find(s => s.value === selectedSort)?.label}</span>
              </span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {showSortMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowSortMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-[#333333] rounded-lg shadow-xl z-20 overflow-hidden">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSelectedSort(option.value);
                        setShowSortMenu(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#2d2d2d] transition-colors ${
                        selectedSort === option.value
                          ? 'text-purple-400 bg-purple-500/10'
                          : 'text-gray-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-red-700 transition-all duration-300 active:scale-95"
          >
            Search
          </button>
        </div>
      </div>

      {/* Niche Grid */}
      {niches.length === 0 && !isLoading ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#252525] mb-4">
            <Filter className="w-8 h-8 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No niches found</h3>
          <p className="text-gray-400">Try a different search term or clear the filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {niches.map((niche) => (
            <Link
              key={niche.id}
              to={`/niches/${niche.id}`}
              className="group block bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#333333] hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20 hover:-translate-y-1"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-[#0f0f0f] overflow-hidden">
                {niche.thumbnail ? (
                  <img
                    src={niche.thumbnail}
                    alt={niche.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-900/30 to-red-900/30 flex items-center justify-center">
                    <Image className="w-12 h-12 text-white/30" />
                  </div>
                )}

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Stats overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs text-white/80">
                    <span className="flex items-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{formatNumber(niche.subscribers)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Image className="w-3 h-3" />
                      <span>{formatNumber(niche.gifs)}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors line-clamp-1">
                  {niche.name}
                </h3>

                {/* Tags */}
                {niche.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {niche.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-[#252525] text-gray-400 text-xs rounded-md hover:bg-[#2d2d2d] hover:text-gray-300 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                    {niche.tags.length > 4 && (
                      <span className="px-2 py-0.5 text-gray-600 text-xs">
                        +{niche.tags.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Loading State */}
      {isLoading && page === 1 && (
        <div className="flex justify-center py-12">
          <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full"></div>
        </div>
      )}

      {/* Load More */}
      {hasMore && !isLoading && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setPage(p => p + 1)}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-red-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-red-700 transition-all duration-300 shadow-lg shadow-purple-900/30 hover:shadow-purple-900/50 active:scale-95"
          >
            Load More Niches
          </button>
        </div>
      )}
    </div>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
