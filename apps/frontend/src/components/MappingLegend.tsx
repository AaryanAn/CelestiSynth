import React from 'react';
import { ArrowRight, Music, Palette, Eye, BarChart3 } from 'lucide-react';
import { Analysis, GenerateResponse } from '../lib/types';

interface MappingLegendProps {
  analysis: Analysis;
  response: GenerateResponse;
}

export const MappingLegend: React.FC<MappingLegendProps> = ({ analysis, response }) => {
  const { mood, colors, objects, metrics } = analysis;
  const { params } = response;

  const mappingRules = [
    {
      visual: 'Brightness',
      value: `${(metrics.brightness_avg * 100).toFixed(1)}%`,
      music: 'Pitch Center',
      result: `${params.pitch_center_hz.toFixed(0)} Hz`,
      icon: <Eye className="w-4 h-4" />,
      color: 'text-cosmic-400'
    },
    {
      visual: 'Complexity',
      value: `${(metrics.complexity * 100).toFixed(1)}%`,
      music: 'Tempo',
      result: `${params.tempo_bpm} BPM`,
      icon: <BarChart3 className="w-4 h-4" />,
      color: 'text-purple-400'
    },
    {
      visual: 'Mood',
      value: mood.join(', '),
      music: 'Scale',
      result: params.scale,
      icon: <Music className="w-4 h-4" />,
      color: 'text-pink-400'
    },
    {
      visual: 'Colors',
      value: colors.join(', '),
      music: 'Timbre',
      result: params.timbres[0],
      icon: <Palette className="w-4 h-4" />,
      color: 'text-cyan-400'
    }
  ];

  return (
    <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
      <h3 className="text-xl font-semibold text-slate-200 mb-6">
        How Starlight Became Music
      </h3>
      
      <div className="space-y-4">
        {mappingRules.map((rule, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`${rule.color}`}>
                {rule.icon}
              </div>
              <div>
                <p className="text-slate-300 font-medium">{rule.visual}</p>
                <p className="text-sm text-slate-400">{rule.value}</p>
              </div>
            </div>
            
            <ArrowRight className="w-5 h-5 text-slate-500 mx-4" />
            
            <div className="text-right">
              <p className="text-slate-300 font-medium">{rule.music}</p>
              <p className="text-sm text-slate-400">{rule.result}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-cosmic-500/10 to-purple-500/10 rounded-lg border border-cosmic-500/20">
        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-cosmic-400">The Science:</strong> Each visual element maps to specific musical parameters. 
          Brightness controls pitch height, complexity drives tempo, mood determines scale harmony, 
          and colors influence instrument timbre. This creates a unique sonic fingerprint for every cosmic image.
        </p>
      </div>
    </div>
  );
};
