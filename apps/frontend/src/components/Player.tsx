import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Download, Volume2, Star, RefreshCw } from 'lucide-react';

interface PlayerProps {
  audioUrl: string;
  params: {
    scale: string;
    tempo_bpm: number;
    timbres: string[];
    pitch_center_hz: number;
    gain_db: number;
  };
  poeticCaption?: string;
  onRemix?: () => void;
  isRemixing?: boolean;
}

export const Player: React.FC<PlayerProps> = ({ audioUrl, params, poeticCaption, onRemix, isRemixing }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);

  // Create celestial waveform visualization
  const drawWaveform = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#3b82f6');
    gradient.addColorStop(0.5, '#8b5cf6');
    gradient.addColorStop(1, '#ec4899');

    // Draw animated waveform bars
    const barCount = 64;
    const barWidth = canvas.width / barCount;
    const time = Date.now() * 0.001;

    for (let i = 0; i < barCount; i++) {
      const x = i * barWidth;
      const frequency = i / barCount;
      
      // Create animated height based on time and frequency
      const wave1 = Math.sin(time * 2 + frequency * 10) * 0.5;
      const wave2 = Math.sin(time * 1.5 + frequency * 15) * 0.3;
      const wave3 = Math.sin(time * 3 + frequency * 5) * 0.2;
      
      const height = (wave1 + wave2 + wave3 + 1) * canvas.height * 0.3;
      const barHeight = Math.max(height, 4); // Minimum height
      
      // Create celestial effect with stars
      if (Math.random() > 0.98) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + barWidth/2 - 1, canvas.height / 2 - barHeight / 2, 2, 2);
      }
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x + 1, canvas.height / 2 - barHeight / 2, barWidth - 2, barHeight);
    }

    // Always animate, not just when playing
    animationRef.current = requestAnimationFrame(drawWaveform);
  };

  useEffect(() => {
    const fullAudioUrl = audioUrl.startsWith('http') ? audioUrl : `http://localhost:8080${audioUrl}`;
    console.log('Loading audio from:', fullAudioUrl);

    const audio = new Audio(fullAudioUrl);
    audioRef.current = audio;

    // Set up audio context for visualization (simplified to avoid CORS issues)
    const setupAudioContext = async () => {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const analyserNode = ctx.createAnalyser();
        
        analyserNode.fftSize = 256;
        // Don't connect to audio element to avoid CORS issues
        // Just use the analyser for visualization
        
        setAudioContext(ctx);
        setAnalyser(analyserNode);
      } catch (error) {
        console.error('Audio context setup failed:', error);
      }
    };

    setupAudioContext();

    // Event listeners
    audio.addEventListener('loadeddata', () => {
      console.log('Audio loaded successfully');
      setIsLoading(false);
      setDuration(audio.duration);
      // Start the waveform animation
      drawWaveform();
    });

    audio.addEventListener('error', (e) => {
      console.error('Audio error:', e);
      setIsLoading(false);
    });

    audio.addEventListener('play', () => {
      setIsPlaying(true);
      if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
      }
      drawWaveform();
    });

    audio.addEventListener('pause', () => {
      setIsPlaying(false);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    });

    audio.addEventListener('ended', () => {
      setIsPlaying(false);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    });

    audio.addEventListener('timeupdate', () => {
      setCurrentTime(audio.currentTime);
    });

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      audio.pause();
      audio.src = '';
    };
  }, [audioUrl]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  const handleDownload = () => {
    const fullAudioUrl = audioUrl.startsWith('http') ? audioUrl : `http://localhost:8080${audioUrl}`;
    const link = document.createElement('a');
    link.href = fullAudioUrl;
    link.download = `celestisynth-${Date.now()}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
        <div className="flex items-center justify-center h-32">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-cosmic-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-slate-300">Loading cosmic track...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
      <div className="flex items-center mb-6">
        <Star className="w-6 h-6 text-cosmic-400 mr-3 animate-twinkle" />
        <h3 className="text-xl font-semibold text-slate-200">Your Cosmic Track</h3>
      </div>

      {/* Celestial Waveform Visualization */}
      <div className="mb-6 relative">
        <canvas
          ref={canvasRef}
          width={800}
          height={120}
          className="w-full h-30 rounded-lg bg-gradient-to-r from-space-900 to-space-800 border border-cosmic-500/20"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {!isPlaying && (
            <div className="text-slate-400 text-sm opacity-60">
              Click play to see the cosmic waveform dance
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full cosmic-gradient flex items-center justify-center hover:scale-105 transition-transform cosmic-glow"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 text-white" />
            ) : (
              <Play className="w-7 h-7 text-white ml-1" />
            )}
          </button>
          
          <div className="text-sm text-slate-400">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {onRemix && (
            <button
              onClick={onRemix}
              disabled={isRemixing}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isRemixing ? 'animate-spin' : ''}`} />
              <span>{isRemixing ? 'Remixing...' : 'Remix Universe'}</span>
            </button>
          )}
          
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-4 py-2 bg-cosmic-600 hover:bg-cosmic-700 text-white rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download MP3</span>
          </button>
        </div>
      </div>

      {/* Poetic Caption */}
      {poeticCaption && (
        <div className="mb-6 p-4 bg-gradient-to-r from-cosmic-900/50 to-space-900/50 rounded-lg border border-cosmic-500/20">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="w-4 h-4 text-cosmic-400" />
            <span className="text-cosmic-400 text-sm font-medium">Cosmic Poetry</span>
          </div>
          <p className="text-slate-200 italic text-center leading-relaxed">
            "{poeticCaption}"
          </p>
        </div>
      )}

      {/* Track Info */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div className="p-3 bg-white/5 rounded-lg">
          <p className="text-slate-400 mb-1">Scale</p>
          <p className="text-slate-200 font-medium">{params.scale}</p>
        </div>
        <div className="p-3 bg-white/5 rounded-lg">
          <p className="text-slate-400 mb-1">Tempo</p>
          <p className="text-slate-200 font-medium">{params.tempo_bpm} BPM</p>
        </div>
        <div className="p-3 bg-white/5 rounded-lg">
          <p className="text-slate-400 mb-1">Pitch</p>
          <p className="text-slate-200 font-medium">{params.pitch_center_hz.toFixed(0)} Hz</p>
        </div>
        <div className="p-3 bg-white/5 rounded-lg">
          <p className="text-slate-400 mb-1">Timbre</p>
          <p className="text-slate-200 font-medium">{params.timbres[0]}</p>
        </div>
      </div>
    </div>
  );
};
