import React from 'react';
import { RecommendationResult } from '../types';
import { formatNumber, formatDuration, formatRelativeTime } from '../utils/math';
import { ThumbsUp, Eye, Users, TrendingUp, MessageCircle, Clock, HeartHandshake } from 'lucide-react';

interface VideoCardProps {
  video: RecommendationResult;
  rank: number;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, rank }) => {
  const percentage = (video.similarityScore * 100).toFixed(1);

  return (
    <div className="flex flex-col gap-3 group">
      {/* Thumbnail Container */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-800">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Match Score Badge */}
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded border border-white/10">
          Match: <span className="text-green-400">{percentage}%</span>
        </div>
        
        {/* Rank Badge */}
        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded shadow-lg z-10">
          #{rank}
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-zinc-200 text-[10px] font-medium px-2 py-1 rounded-full uppercase tracking-wider border border-white/5">
          {video.category}
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
          {formatDuration(video.rawStats.durationSeconds)}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1">
        <h3 className="text-white font-semibold line-clamp-2 leading-tight group-hover:text-blue-400 transition-colors">
          {video.title}
        </h3>
        <div className="text-zinc-400 text-sm flex items-center gap-1.5 flex-wrap">
          <span>{video.channel}</span>
          <span className="text-zinc-600">•</span>
          <span className={video.vector.recency > 7 ? 'text-green-400 font-medium' : ''}>
            {formatRelativeTime(video.rawStats.uploadDateTimestamp)}
          </span>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-y-1 gap-x-2 mt-2 text-xs text-zinc-500">
          {/* Row 1 */}
          <div className="flex items-center gap-1.5" title="Views">
            <Eye size={12} className={video.vector.views > 7 ? 'text-blue-400' : ''} />
            {formatNumber(video.rawStats.views)} views
          </div>
          <div className="flex items-center gap-1.5" title="Likes">
            <ThumbsUp size={12} className={video.vector.likes > 7 ? 'text-green-400' : ''} />
            {formatNumber(video.rawStats.likes)}
          </div>
          
          {/* Row 2 */}
          <div className="flex items-center gap-1.5" title="Subscribers">
            <Users size={12} className={video.vector.subscribers > 7 ? 'text-purple-400' : ''} />
            {formatNumber(video.rawStats.subscribers)} subs
          </div>
          <div className="flex items-center gap-1.5" title="Comments">
            <MessageCircle size={12} className={video.vector.comments > 7 ? 'text-yellow-400' : ''} />
            {formatNumber(video.rawStats.comments)}
          </div>
          
          {/* Row 3 - Extended info */}
          <div className="flex items-center gap-1.5" title="Engagement Rate">
            <HeartHandshake size={12} className={video.vector.engagement > 7 ? 'text-pink-400' : ''} />
            {video.rawStats.engagementRate.toFixed(1)}% Eng.
          </div>
          <div className="flex items-center gap-1.5" title="Popularity Score">
            <TrendingUp size={12} className={video.vector.popularity > 7 ? 'text-red-400' : ''} />
            Score: {video.rawStats.popularityScore}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;