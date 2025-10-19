import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

interface BeautifulWaveformProps {
  audioUrl: string;
  isPlaying: boolean;
  onPlayPause: () => void;
  currentTime: number;
  duration: number;
  className?: string;
}

export const BeautifulWaveform: React.FC<BeautifulWaveformProps> = ({
  audioUrl,
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  className = ""
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [dataArray, setDataArray] = useState<Uint8Array | null>(null);

  useEffect(() => {
    // Initialize audio context and analyser
    const initAudioContext = async () => {
      try {
        const audio = new Audio(audioUrl);
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = ctx.createMediaElementSource(audio);
        const analyserNode = ctx.createAnalyser();
        
        analyserNode.fftSize = 256;
        const bufferLength = analyserNode.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        
        source.connect(analyserNode);
        analyserNode.connect(ctx.destination);
        
        setAudioContext(ctx);
        setAnalyser(analyserNode);
        setDataArray(dataArray);
      } catch (error) {
        console.error('Failed to initialize audio context:', error);
      }
    };

    initAudioContext();
  }, [audioUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analyser || !dataArray) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      if (isPlaying && analyser) {
        analyser.getByteFrequencyData(dataArray);
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create beautiful gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(15, 23, 42, 0.8)');
      gradient.addColorStop(0.5, 'rgba(30, 41, 59, 0.6)');
      gradient.addColorStop(1, 'rgba(51, 65, 85, 0.8)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw waveform bars
      const barWidth = (canvas.width / dataArray.length) * 2.5;
      let barHeight;
      let x = 0;

      for (let i = 0; i < dataArray.length; i++) {
        barHeight = (dataArray[i] / 255) * canvas.height * 0.8;

        // Create beautiful gradient for each bar
        const barGradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - barHeight);
        
        // Color based on frequency and position
        const hue = (i / dataArray.length) * 300 + 200; // Purple to pink range
        const saturation = 70 + (dataArray[i] / 255) * 30;
        const lightness = 50 + (dataArray[i] / 255) * 30;
        
        barGradient.addColorStop(0, `hsla(${hue}, ${saturation}%, ${lightness}%, 0.3)`);
        barGradient.addColorStop(0.5, `hsla(${hue}, ${saturation}%, ${lightness}%, 0.7)`);
        barGradient.addColorStop(1, `hsla(${hue}, ${saturation}%, ${lightness}%, 1)`);

        ctx.fillStyle = barGradient;
        
        // Draw bar with rounded top
        ctx.beginPath();
        ctx.roundRect(x, canvas.height - barHeight, barWidth, barHeight, [0, 0, 4, 4]);
        ctx.fill();

        // Add glow effect
        ctx.shadowColor = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.5)`;
        ctx.shadowBlur = 8;
        ctx.fill();

        x += barWidth + 1;
      }

      // Draw progress indicator
      const progress = duration > 0 ? currentTime / duration : 0;
      const progressX = progress * canvas.width;
      
      // Create progress gradient
      const progressGradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      progressGradient.addColorStop(0, 'rgba(147, 51, 234, 0.8)');
      progressGradient.addColorStop(1, 'rgba(236, 72, 153, 0.8)');
      
      ctx.shadowBlur = 0;
      ctx.strokeStyle = progressGradient;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(progressX, 0);
      ctx.lineTo(progressX, canvas.height);
      ctx.stroke();

      // Add pulsing effect when playing
      if (isPlaying) {
        const pulse = Math.sin(Date.now() * 0.01) * 0.1 + 0.9;
        ctx.globalAlpha = pulse;
        ctx.fillStyle = 'rgba(147, 51, 234, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, currentTime, duration, analyser, dataArray]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        width={800}
        height={120}
        className="w-full h-30 rounded-lg border border-cosmic-500/20 shadow-lg"
      />
      
      {/* Play/Pause Button Overlay */}
      <button
        onClick={onPlayPause}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 text-white" />
        ) : (
          <Play className="w-6 h-6 text-white ml-1" />
        )}
      </button>

      {/* Time Display */}
      <div className="absolute bottom-2 right-2 text-xs text-slate-300 bg-slate-900/50 px-2 py-1 rounded">
        {Math.floor(currentTime / 60)}:{(currentTime % 60).toFixed(0).padStart(2, '0')} / {Math.floor(duration / 60)}:{(duration % 60).toFixed(0).padStart(2, '0')}
      </div>
    </div>
  );
};
