import { Link } from 'react-router-dom';
import { Users, Image, ArrowRight } from 'lucide-react';
import type { NicheBriefInfo } from '../types/api';

interface NicheCardProps {
  niche: NicheBriefInfo;
}

export default function NicheCard({ niche }: NicheCardProps) {
  return (
    <Link
      to={`/niches/${niche.id}`}
      className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-900/30 via-[#1a1a1a] to-red-900/30 p-6 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-purple-900/30"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-0" />
      
      {/* Cover Image (if available) */}
      {niche.thumbnail && (
        <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
          <img
            src={niche.thumbnail}
            alt=""
            className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 space-y-3">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/40 to-red-500/40 backdrop-blur-sm flex items-center justify-center group-hover:from-purple-500/60 group-hover:to-red-500/60 transition-colors">
          <Image className="w-6 h-6 text-white" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white line-clamp-1 group-hover:text-purple-300 transition-colors">
          {niche.name}
        </h3>

        {/* Stats */}
        <div className="flex items-center space-x-4 text-xs text-gray-400">
          <span className="flex items-center space-x-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>{formatNumber(niche.subscribers)}</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Image className="w-3.5 h-3.5" />
            <span>{formatNumber(niche.gifs)}</span>
          </span>
        </div>

        {/* Tags preview */}
        {niche.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {niche.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-white/10 backdrop-blur-sm text-gray-300 text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
            {niche.tags.length > 3 && (
              <span className="px-2 py-0.5 text-gray-500 text-xs">
                +{niche.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* View Button */}
        <div className="pt-2 flex items-center space-x-2 text-purple-400 text-sm font-medium group-hover:text-purple-300 transition-colors">
          <span>Browse</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}
