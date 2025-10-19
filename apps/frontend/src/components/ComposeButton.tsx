import React from 'react';
import { Music, Loader2 } from 'lucide-react';

interface ComposeButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export const ComposeButton: React.FC<ComposeButtonProps> = ({ 
  onClick, 
  isLoading, 
  disabled = false 
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        w-full py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300
        flex items-center justify-center space-x-3
        ${isLoading || disabled
          ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
          : 'cosmic-gradient text-white hover:scale-105 cosmic-glow hover:shadow-xl'
        }
      `}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>Translating starlight to sound<span className="loading-dots"></span></span>
        </>
      ) : (
        <>
          <Music className="w-6 h-6" />
          <span>Compose Cosmic Track</span>
        </>
      )}
    </button>
  );
};
