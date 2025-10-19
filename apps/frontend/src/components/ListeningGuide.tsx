import React, { useState } from 'react';
import { Music, Play, Pause, ExternalLink, RefreshCw, Youtube } from 'lucide-react';
import { CurateResponse } from '../lib/types';

interface ListeningGuideProps {
  recommendation: CurateResponse;
  onRemix: () => void;
  isRemixing: boolean;
}

export const ListeningGuide: React.FC<ListeningGuideProps> = ({ 
  recommendation, 
  onRemix, 
  isRemixing 
}) => {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const handleVideoPlay = (query: string) => {
    setPlayingVideo(query);
  };

  const handleVideoPause = () => {
    setPlayingVideo(null);
  };

  const getYouTubeEmbedUrl = (query: string) => {
    // This would typically search YouTube API, but for demo we'll use a placeholder
    const encodedQuery = encodeURIComponent(query);
    return `https://www.youtube.com/embed?listType=search&list=${encodedQuery}`;
  };

  return (
    <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Music className="w-6 h-6 text-cosmic-400" />
          <h2 className="text-2xl font-bold text-slate-200">Cosmic Music Guide</h2>
        </div>
        
        <button
          onClick={onRemix}
          disabled={isRemixing}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-4 h-4 ${isRemixing ? 'animate-spin' : ''}`} />
          <span>{isRemixing ? 'Remixing...' : 'Remix Guide'}</span>
        </button>
      </div>

      {/* Caption */}
      <div className="mb-6 p-4 bg-gradient-to-r from-cosmic-900/50 to-space-900/50 rounded-lg border border-cosmic-500/20">
        <p className="text-slate-200 italic text-center leading-relaxed">
          "{recommendation.caption}"
        </p>
      </div>

      {/* Mixes */}
      <div className="space-y-4">
        {recommendation.mixes.map((mix, index) => (
          <div key={index} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-semibold text-slate-200">{mix.title}</h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-400">
                  {mix.tempo_bpm[0]}-{mix.tempo_bpm[1]} BPM
                </span>
                <span className="text-sm text-slate-400">•</span>
                <span className="text-sm text-slate-400">{mix.era.join(', ')}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <h4 className="text-sm font-medium text-slate-300 mb-2">Vibe</h4>
                <div className="flex flex-wrap gap-2">
                  {mix.vibe.map((v, i) => (
                    <span key={i} className="px-2 py-1 bg-cosmic-600/30 text-cosmic-300 rounded text-sm">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-slate-300 mb-2">Instruments</h4>
                <div className="flex flex-wrap gap-2">
                  {mix.instruments.map((instrument, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-600/30 text-slate-300 rounded text-sm">
                      {instrument}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* YouTube Video Preview */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-slate-300 mb-2">Preview</h4>
              <div className="relative bg-slate-900 rounded-lg overflow-hidden">
                <iframe
                  src={getYouTubeEmbedUrl(mix.queries[0])}
                  title={`${mix.title} preview`}
                  className="w-full h-48"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Search Queries */}
            <div>
              <h4 className="text-sm font-medium text-slate-300 mb-2">Search Queries</h4>
              <div className="flex flex-wrap gap-2">
                {mix.queries.map((query, i) => (
                  <button
                    key={i}
                    onClick={() => window.open(`https://open.spotify.com/search/${encodeURIComponent(query)}`, '_blank')}
                    className="flex items-center space-x-1 px-3 py-1 bg-green-600/20 hover:bg-green-600/30 text-green-300 rounded text-sm transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{query}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Global Queries */}
      <div className="mt-6 p-4 bg-slate-800/30 rounded-lg">
        <h3 className="text-lg font-semibold text-slate-200 mb-3">Global Search</h3>
        <div className="flex flex-wrap gap-2">
          {recommendation.global_queries.map((query, i) => (
            <button
              key={i}
              onClick={() => window.open(`https://open.spotify.com/search/${encodeURIComponent(query)}`, '_blank')}
              className="flex items-center space-x-1 px-3 py-2 bg-cosmic-600/20 hover:bg-cosmic-600/30 text-cosmic-300 rounded-lg transition-colors"
            >
              <Youtube className="w-4 h-4" />
              <span>{query}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Metadata */}
      <div className="mt-4 text-xs text-slate-500 text-center">
        Generated with seed {recommendation.metadata.seed} • Platform: {recommendation.metadata.platform}
      </div>
    </div>
  );
};