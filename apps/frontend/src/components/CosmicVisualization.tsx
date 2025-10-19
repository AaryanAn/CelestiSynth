import React, { useState } from 'react';
import { Image, Download, Eye, EyeOff, Sparkles } from 'lucide-react';

interface CosmicVisualizationProps {
  visualizationUrl?: string;
  className?: string;
}

export const CosmicVisualization: React.FC<CosmicVisualizationProps> = ({ 
  visualizationUrl, 
  className = "" 
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  if (!visualizationUrl) {
    return null;
  }

  const handleDownload = () => {
    if (visualizationUrl) {
      const link = document.createElement('a');
      link.href = `http://localhost:8080${visualizationUrl}`;
      link.download = `cosmic-visualization-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
    console.error('Failed to load cosmic visualization');
  };

  return (
    <div className={`glass-effect rounded-2xl p-6 cosmic-border cosmic-glow ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Sparkles className="w-6 h-6 text-cosmic-400" />
          <h3 className="text-xl font-bold text-slate-200">Cosmic Visualization</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="p-2 rounded-lg bg-cosmic-600/20 hover:bg-cosmic-600/30 text-cosmic-400 transition-colors"
            title={isVisible ? "Hide visualization" : "Show visualization"}
          >
            {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          
          <button
            onClick={handleDownload}
            className="p-2 rounded-lg bg-cosmic-600/20 hover:bg-cosmic-600/30 text-cosmic-400 transition-colors"
            title="Download visualization"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {isVisible && (
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 border-2 border-cosmic-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-slate-300">Generating cosmic visualization...</span>
              </div>
            </div>
          )}
          
          <div className="relative overflow-hidden rounded-lg bg-slate-900/50">
            <img
              src={`http://localhost:8080${visualizationUrl}`}
              alt="AI-generated cosmic visualization"
              className="w-full h-auto max-h-96 object-contain"
              onLoad={handleImageLoad}
              onError={handleImageError}
              onLoadStart={() => setIsLoading(true)}
            />
            
            {/* Overlay with cosmic glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent pointer-events-none" />
          </div>
          
          <p className="text-slate-400 text-sm mt-3 text-center">
            AI-generated cosmic visualization based on your image analysis and audio parameters
          </p>
        </div>
      )}
    </div>
  );
};
