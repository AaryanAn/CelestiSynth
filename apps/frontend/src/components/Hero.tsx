import React from 'react';
import { Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center py-12 px-4">
      <div className="flex items-center justify-center mb-6">
        <Sparkles className="w-8 h-8 text-cosmic-400 mr-3 animate-twinkle" />
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cosmic-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          CelestiSynth
        </h1>
        <Sparkles className="w-8 h-8 text-cosmic-400 ml-3 animate-twinkle" style={{ animationDelay: '1s' }} />
      </div>
      
      <p className="text-xl md:text-2xl text-slate-300 mb-4 font-light">
        Transform starlight into sound
      </p>
      
      <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Upload any astronomy image and watch as AI analyzes its mood, colors, and composition 
        to create a unique ambient soundtrack. Each photo becomes its own story — and a song.
      </p>
      
      <div className="mt-8 flex items-center justify-center space-x-2 text-sm text-slate-500">
        <div className="w-2 h-2 bg-cosmic-500 rounded-full animate-pulse"></div>
        <span>Powered by Gemini Vision AI</span>
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>
    </div>
  );
};
