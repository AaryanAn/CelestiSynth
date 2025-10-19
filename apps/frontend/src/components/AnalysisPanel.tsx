import React from 'react';
import { Brain, Palette, Eye, BarChart3 } from 'lucide-react';
import { Analysis } from '../lib/types';

interface AnalysisPanelProps {
  analysis: Analysis;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ analysis }) => {
  const { mood, colors, objects, description, metrics } = analysis;

  return (
    <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
      <div className="flex items-center mb-6">
        <Brain className="w-6 h-6 text-cosmic-400 mr-3" />
        <h3 className="text-xl font-semibold text-slate-200">AI Analysis</h3>
      </div>

      {/* Description */}
      <div className="mb-6">
        <p className="text-slate-300 text-lg leading-relaxed italic">
          "{description}"
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mood */}
        <div>
          <div className="flex items-center mb-3">
            <Eye className="w-5 h-5 text-purple-400 mr-2" />
            <h4 className="font-medium text-slate-200">Mood</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {mood.map((m, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <div className="flex items-center mb-3">
            <Palette className="w-5 h-5 text-pink-400 mr-2" />
            <h4 className="font-medium text-slate-200">Colors</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {colors.map((color, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm border border-pink-500/30"
              >
                {color}
              </span>
            ))}
          </div>
        </div>

        {/* Objects */}
        {objects.length > 0 && (
          <div className="md:col-span-2">
            <div className="flex items-center mb-3">
              <BarChart3 className="w-5 h-5 text-cyan-400 mr-2" />
              <h4 className="font-medium text-slate-200">Detected Objects</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {objects.map((obj, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30"
                >
                  {obj}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Metrics */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <h4 className="font-medium text-slate-200 mb-3">Image Metrics</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-slate-400 mb-1">Brightness</p>
            <div className="w-full bg-space-800 rounded-full h-2">
              <div
                className="bg-cosmic-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${metrics.brightness_avg * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {(metrics.brightness_avg * 100).toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-400 mb-1">Complexity</p>
            <div className="w-full bg-space-800 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${metrics.complexity * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {(metrics.complexity * 100).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
