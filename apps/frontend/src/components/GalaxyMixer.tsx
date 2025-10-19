import React, { useState, useEffect } from 'react';
import { Sliders, Volume2, Zap, Sparkles } from 'lucide-react';

interface GalaxyMixerProps {
  onParametersChange: (params: MixerParameters) => void;
  initialParams?: MixerParameters;
  isGenerating?: boolean;
}

export interface MixerParameters {
  moodIntensity: number; // 0-1
  brightness: number; // 0-1
  complexity: number; // 0-1
  cosmicEnergy: number; // 0-1
}

export const GalaxyMixer: React.FC<GalaxyMixerProps> = ({ 
  onParametersChange, 
  initialParams,
  isGenerating = false 
}) => {
  const [params, setParams] = useState<MixerParameters>(
    initialParams || {
      moodIntensity: 0.5,
      brightness: 0.5,
      complexity: 0.5,
      cosmicEnergy: 0.5
    }
  );

  useEffect(() => {
    onParametersChange(params);
  }, [params, onParametersChange]);

  const handleSliderChange = (key: keyof MixerParameters, value: number) => {
    setParams(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const getSliderColor = (key: keyof MixerParameters) => {
    const colors = {
      moodIntensity: 'from-purple-500 to-pink-500',
      brightness: 'from-yellow-400 to-orange-500',
      complexity: 'from-blue-500 to-cyan-500',
      cosmicEnergy: 'from-green-400 to-emerald-500'
    };
    return colors[key];
  };

  const getSliderIcon = (key: keyof MixerParameters) => {
    const icons = {
      moodIntensity: <Sparkles className="w-4 h-4" />,
      brightness: <Zap className="w-4 h-4" />,
      complexity: <Sliders className="w-4 h-4" />,
      cosmicEnergy: <Volume2 className="w-4 h-4" />
    };
    return icons[key];
  };

  const getSliderLabel = (key: keyof MixerParameters) => {
    const labels = {
      moodIntensity: 'Mood Intensity',
      brightness: 'Stellar Brightness',
      complexity: 'Cosmic Complexity',
      cosmicEnergy: 'Cosmic Energy'
    };
    return labels[key];
  };

  const getSliderDescription = (key: keyof MixerParameters, value: number) => {
    const descriptions = {
      moodIntensity: value < 0.3 ? 'Serene & Calm' : value < 0.7 ? 'Balanced' : 'Intense & Dynamic',
      brightness: value < 0.3 ? 'Dark & Mysterious' : value < 0.7 ? 'Moderate' : 'Bright & Radiant',
      complexity: value < 0.3 ? 'Simple & Pure' : value < 0.7 ? 'Moderate' : 'Complex & Layered',
      cosmicEnergy: value < 0.3 ? 'Gentle & Subtle' : value < 0.7 ? 'Moderate' : 'Powerful & Energetic'
    };
    return descriptions[key];
  };

  return (
    <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
      <div className="flex items-center space-x-2 mb-6">
        <Sliders className="w-6 h-6 text-cosmic-400" />
        <h3 className="text-xl font-bold text-slate-200">Galaxy Mixer</h3>
        <div className="ml-auto">
          <span className="text-xs text-slate-400 bg-cosmic-900/50 px-2 py-1 rounded">
            Real-time AI
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(params).map(([key, value]) => (
          <div key={key} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="text-cosmic-400">
                  {getSliderIcon(key as keyof MixerParameters)}
                </div>
                <span className="text-slate-300 font-medium">
                  {getSliderLabel(key as keyof MixerParameters)}
                </span>
              </div>
              <span className="text-slate-400 text-sm">
                {Math.round(value * 100)}%
              </span>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={value}
                onChange={(e) => handleSliderChange(key as keyof MixerParameters, parseFloat(e.target.value))}
                disabled={isGenerating}
                className={`w-full h-2 rounded-lg appearance-none cursor-pointer slider-${key} ${
                  isGenerating ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                style={{
                  background: `linear-gradient(to right, rgb(59 130 246) 0%, rgb(59 130 246) ${value * 100}%, rgb(30 41 59) ${value * 100}%, rgb(30 41 59) 100%)`
                }}
              />
              
              {/* Glow effect */}
              <div 
                className="absolute top-0 left-0 h-2 rounded-lg opacity-30 pointer-events-none"
                style={{
                  width: `${value * 100}%`,
                  background: `linear-gradient(to right, var(--tw-gradient-stops))`,
                  backgroundImage: `linear-gradient(to right, rgb(147 51 234), rgb(236 72 153))`
                }}
              />
            </div>
            
            <p className="text-xs text-slate-400">
              {getSliderDescription(key as keyof MixerParameters, value)}
            </p>
          </div>
        ))}
      </div>

      {/* Real-time preview */}
      <div className="mt-6 p-4 bg-gradient-to-r from-cosmic-900/30 to-space-900/30 rounded-lg border border-cosmic-500/20">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-xs text-slate-300 font-medium">AI Preview</span>
        </div>
        <p className="text-xs text-slate-400">
          {params.moodIntensity > 0.7 && params.cosmicEnergy > 0.7 
            ? "Epic cosmic symphony with intense emotional depth"
            : params.brightness > 0.7 && params.complexity < 0.3
            ? "Bright, simple celestial melody"
            : params.moodIntensity < 0.3 && params.cosmicEnergy < 0.3
            ? "Gentle, serene space ambient"
            : "Balanced cosmic composition with layered textures"
          }
        </p>
      </div>

      {/* Mixer controls */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setParams({
            moodIntensity: 0.5,
            brightness: 0.5,
            complexity: 0.5,
            cosmicEnergy: 0.5
          })}
          disabled={isGenerating}
          className="px-4 py-2 text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors disabled:opacity-50"
        >
          Reset to Center
        </button>
        
        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <div className="w-1 h-1 bg-cosmic-400 rounded-full" />
          <span>Live AI Processing</span>
        </div>
      </div>
    </div>
  );
};
