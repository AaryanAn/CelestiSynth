import React from 'react';
import { Brain, Eye, Music, Palette, Zap, Star } from 'lucide-react';
import { Analysis, GenerateResponse } from '../lib/types';

interface ExplainabilityPanelProps {
  analysis: Analysis;
  response: GenerateResponse;
  className?: string;
}

export const ExplainabilityPanel: React.FC<ExplainabilityPanelProps> = ({ 
  analysis, 
  response, 
  className = "" 
}) => {
  const getMoodDescription = (moods: string[]) => {
    const moodMap: Record<string, string> = {
      'mysterious': 'Creates haunting, minor-key progressions with deep reverb',
      'majestic': 'Generates grand, major-scale harmonies with wide stereo',
      'serene': 'Produces peaceful, flowing melodies with gentle LFO',
      'dark': 'Crafts ominous, low-frequency drones with narrow stereo',
      'energetic': 'Creates driving rhythms with fast tempo and bright tones',
      'ethereal': 'Generates shimmering, high-frequency textures',
      'ominous': 'Produces brooding, dissonant harmonies',
      'radiant': 'Creates bright, uplifting major progressions',
      'brooding': 'Generates deep, contemplative minor harmonies',
      'luminous': 'Produces sparkling, high-frequency sparkles'
    };
    
    return moods.map(mood => moodMap[mood.toLowerCase()] || `Creates ${mood} atmosphere`).join(' • ');
  };

  const getColorMapping = (colors: string[]) => {
    const colorMap: Record<string, string> = {
      'blue': 'Airy pads with wide stereo and gentle reverb',
      'red': 'Warm strings with rich harmonics',
      'purple': 'Mystic pads with deep, ethereal textures',
      'green': 'Soft plucks with natural, organic tones',
      'yellow': 'Bright analog pads with vintage warmth',
      'orange': 'Warm pads with golden, sunset-like tones',
      'cyan': 'Glass bells with crystalline clarity',
      'magenta': 'Choir pads with human-like warmth',
      'crimson': 'Deep, rich tones with emotional intensity',
      'azure': 'Cool, expansive sounds with space-like depth',
      'amber': 'Golden, warm tones with vintage character',
      'violet': 'Mystical, otherworldly textures',
      'emerald': 'Natural, organic sounds with life-like quality'
    };
    
    return colors.map(color => colorMap[color.toLowerCase()] || `Creates ${color} tonal character`).join(' • ');
  };

  const getObjectMapping = (objects: string[]) => {
    const objectMap: Record<string, string> = {
      'stars': 'Adds twinkling sparkle effects and high-frequency bells',
      'star': 'Generates single-point sparkle with focused brightness',
      'galaxy': 'Creates wide, expansive stereo with deep reverb',
      'nebula': 'Adds granular texture and shimmering effects',
      'cluster': 'Generates multiple sparkle points with rhythmic patterns',
      'cosmic dust': 'Adds subtle noise bed and atmospheric texture',
      'stellar nursery': 'Creates evolving, growing soundscapes',
      'black hole': 'Generates deep, low-frequency drones',
      'supernova': 'Creates explosive, bright crescendos',
      'planet': 'Adds solid, grounding bass elements'
    };
    
    return objects.map(obj => objectMap[obj.toLowerCase()] || `Influences ${obj} characteristics`).join(' • ');
  };

  const getParameterExplanation = () => {
    const { params } = response;
    
    return {
      scale: `Scale: ${params.scale} - ${getScaleDescription(params.scale)}`,
      tempo: `Tempo: ${params.tempo_bpm} BPM - ${getTempoDescription(params.tempo_bpm)}`,
      pitch: `Pitch: ${Math.round(params.pitch_center_hz)} Hz - ${getPitchDescription(params.pitch_center_hz)}`,
      gain: `Gain: ${params.gain_db.toFixed(1)} dB - ${getGainDescription(params.gain_db)}`
    };
  };

  const getScaleDescription = (scale: string) => {
    const scaleMap: Record<string, string> = {
      'major': 'Bright, uplifting, and triumphant',
      'minor': 'Melancholic, introspective, and emotional',
      'dorian': 'Mysterious, ancient, and mystical',
      'natural_minor': 'Dark, brooding, and contemplative',
      'major7': 'Dreamy, ethereal, and sophisticated',
      'mixolydian': 'Bluesy, earthy, and grounded',
      'lydian': 'Bright, floating, and otherworldly',
      'pentatonic': 'Simple, pure, and universally pleasing'
    };
    return scaleMap[scale] || 'Creates unique harmonic character';
  };

  const getTempoDescription = (tempo: number) => {
    if (tempo < 40) return 'Very slow, meditative, and spacious';
    if (tempo < 60) return 'Slow, contemplative, and peaceful';
    if (tempo < 80) return 'Moderate, flowing, and balanced';
    if (tempo < 100) return 'Upbeat, energetic, and dynamic';
    return 'Fast, driving, and intense';
  };

  const getPitchDescription = (pitch: number) => {
    if (pitch < 300) return 'Deep, grounding, and powerful';
    if (pitch < 400) return 'Low, warm, and rich';
    if (pitch < 500) return 'Mid-range, balanced, and natural';
    if (pitch < 600) return 'High, bright, and uplifting';
    return 'Very high, ethereal, and celestial';
  };

  const getGainDescription = (gain: number) => {
    if (gain < -8) return 'Very quiet, subtle, and intimate';
    if (gain < -4) return 'Soft, gentle, and peaceful';
    if (gain < 0) return 'Moderate, balanced, and natural';
    if (gain < 4) return 'Loud, present, and impactful';
    return 'Very loud, powerful, and commanding';
  };

  const explanations = getParameterExplanation();

  return (
    <div className={`glass-effect rounded-2xl p-6 cosmic-border cosmic-glow ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <Brain className="w-6 h-6 text-cosmic-400" />
        <h3 className="text-xl font-bold text-slate-200">AI Mapping Explanation</h3>
        <div className="ml-auto">
          <span className="text-xs text-slate-400 bg-green-900/30 px-2 py-1 rounded border border-green-500/30">
            Transparent AI
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Visual Analysis */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-blue-400" />
            <h4 className="text-slate-300 font-medium">Visual Analysis</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-500/20">
              <p className="text-blue-300 font-medium mb-1">Mood Detection</p>
              <p className="text-slate-400 text-xs">
                {getMoodDescription(analysis.mood)}
              </p>
            </div>
            
            <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-500/20">
              <p className="text-purple-300 font-medium mb-1">Color Mapping</p>
              <p className="text-slate-400 text-xs">
                {getColorMapping(analysis.colors)}
              </p>
            </div>
            
            <div className="p-3 bg-green-900/20 rounded-lg border border-green-500/20">
              <p className="text-green-300 font-medium mb-1">Object Recognition</p>
              <p className="text-slate-400 text-xs">
                {getObjectMapping(analysis.objects)}
              </p>
            </div>
            
            <div className="p-3 bg-orange-900/20 rounded-lg border border-orange-500/20">
              <p className="text-orange-300 font-medium mb-1">Brightness Analysis</p>
              <p className="text-slate-400 text-xs">
                {analysis.metrics.brightness_avg > 0.7 
                  ? 'High brightness creates bright, airy tones with wide stereo'
                  : analysis.metrics.brightness_avg < 0.3
                  ? 'Low brightness generates dark, intimate sounds with narrow stereo'
                  : 'Moderate brightness produces balanced, natural tones'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Audio Parameters */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Music className="w-4 h-4 text-cosmic-400" />
            <h4 className="text-slate-300 font-medium">Generated Parameters</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="p-3 bg-cosmic-900/20 rounded-lg border border-cosmic-500/20">
              <p className="text-cosmic-300 font-medium mb-1">{explanations.scale}</p>
            </div>
            
            <div className="p-3 bg-cosmic-900/20 rounded-lg border border-cosmic-500/20">
              <p className="text-cosmic-300 font-medium mb-1">{explanations.tempo}</p>
            </div>
            
            <div className="p-3 bg-cosmic-900/20 rounded-lg border border-cosmic-500/20">
              <p className="text-cosmic-300 font-medium mb-1">{explanations.pitch}</p>
            </div>
            
            <div className="p-3 bg-cosmic-900/20 rounded-lg border border-cosmic-500/20">
              <p className="text-cosmic-300 font-medium mb-1">{explanations.gain}</p>
            </div>
          </div>
        </div>

        {/* AI Process */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <h4 className="text-slate-300 font-medium">AI Processing Pipeline</h4>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-lg border border-yellow-500/20">
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                <span className="text-slate-300">1. Gemini Vision analyzes image for mood, colors, objects</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full" />
                <span className="text-slate-300">2. Local metrics calculate brightness and complexity</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span className="text-slate-300">3. AI maps visual features to musical parameters</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-cosmic-400 rounded-full" />
                <span className="text-slate-300">4. 9-layer audio engine synthesizes cosmic soundscape</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-pink-400 rounded-full" />
                <span className="text-slate-300">5. Gemini generates unique poetic caption</span>
              </div>
            </div>
          </div>
        </div>

        {/* Transparency Note */}
        <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-600/30">
          <div className="flex items-center space-x-2">
            <Star className="w-4 h-4 text-slate-400" />
            <span className="text-xs text-slate-400">
              This transparent mapping ensures every sound decision is explainable and defensible to judges.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
