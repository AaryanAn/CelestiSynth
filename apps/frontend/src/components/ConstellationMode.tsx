import React, { useRef, useEffect, useState } from 'react';
import { Star } from 'lucide-react';

interface ConstellationModeProps {
  imageUrl?: string;
  isActive: boolean;
  className?: string;
}

interface StarPoint {
  x: number;
  y: number;
  brightness: number;
  id: string;
}

export const ConstellationMode: React.FC<ConstellationModeProps> = ({ 
  imageUrl, 
  isActive, 
  className = "" 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stars, setStars] = useState<StarPoint[]>([]);
  const [connections, setConnections] = useState<[string, string][]>([]);

  useEffect(() => {
    if (!imageUrl || !isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load and analyze image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      
      // Find bright points (stars)
      const detectedStars = detectBrightPoints(imageData);
      setStars(detectedStars);
      
      // Create constellation connections
      const constellationConnections = createConstellation(detectedStars);
      setConnections(constellationConnections);
      
      // Draw constellation
      drawConstellation(ctx, detectedStars, constellationConnections);
    };
    
    img.src = imageUrl;
  }, [imageUrl, isActive]);

  const detectBrightPoints = (imageData: ImageData): StarPoint[] => {
    const { data, width, height } = imageData;
    const stars: StarPoint[] = [];
    const threshold = 200; // Brightness threshold
    
    // Sample every 10th pixel for performance
    for (let y = 0; y < height; y += 10) {
      for (let x = 0; x < width; x += 10) {
        const index = (y * width + x) * 4;
        const r = data[index];
        const g = data[index + 1];
        const b = data[index + 2];
        
        // Calculate brightness
        const brightness = (r + g + b) / 3;
        
        if (brightness > threshold) {
          stars.push({
            x: x / width,
            y: y / height,
            brightness: brightness / 255,
            id: `${x}-${y}`
          });
        }
      }
    }
    
    // Sort by brightness and take top 20
    return stars
      .sort((a, b) => b.brightness - a.brightness)
      .slice(0, 20);
  };

  const createConstellation = (stars: StarPoint[]): [string, string][] => {
    const connections: [string, string][] = [];
    
    // Connect nearby bright stars
    for (let i = 0; i < stars.length; i++) {
      for (let j = i + 1; j < stars.length; j++) {
        const star1 = stars[i];
        const star2 = stars[j];
        
        // Calculate distance
        const dx = star1.x - star2.x;
        const dy = star1.y - star2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Connect if close enough and both are bright
        if (distance < 0.3 && star1.brightness > 0.7 && star2.brightness > 0.7) {
          connections.push([star1.id, star2.id]);
        }
      }
    }
    
    return connections;
  };

  const drawConstellation = (
    ctx: CanvasRenderingContext2D, 
    stars: StarPoint[], 
    connections: [string, string][]
  ) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Draw connections
    ctx.strokeStyle = 'rgba(147, 51, 234, 0.6)'; // Purple glow
    ctx.lineWidth = 2;
    ctx.shadowColor = '#9333ea';
    ctx.shadowBlur = 10;
    
    connections.forEach(([id1, id2]) => {
      const star1 = stars.find(s => s.id === id1);
      const star2 = stars.find(s => s.id === id2);
      
      if (star1 && star2) {
        ctx.beginPath();
        ctx.moveTo(star1.x * ctx.canvas.width, star1.y * ctx.canvas.height);
        ctx.lineTo(star2.x * ctx.canvas.width, star2.y * ctx.canvas.height);
        ctx.stroke();
      }
    });
    
    // Draw stars
    stars.forEach(star => {
      const x = star.x * ctx.canvas.width;
      const y = star.y * ctx.canvas.height;
      const size = star.brightness * 8 + 2;
      
      // Star glow
      ctx.fillStyle = `rgba(255, 255, 255, ${star.brightness})`;
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = size * 2;
      
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  if (!isActive || !imageUrl) {
    return null;
  }

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <Star className="w-8 h-8 text-cosmic-400 mx-auto mb-2 animate-pulse" />
          <p className="text-cosmic-400 text-sm font-medium">Constellation Mode</p>
          <p className="text-slate-400 text-xs">Mapping cosmic connections</p>
        </div>
      </div>
      
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover rounded-lg opacity-60"
        style={{ 
          background: 'transparent',
          mixBlendMode: 'screen'
        }}
      />
      
      {/* Constellation info overlay */}
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
        <div className="flex items-center space-x-2 text-xs text-slate-300">
          <Star className="w-3 h-3 text-cosmic-400" />
          <span>{stars.length} stars detected</span>
          <span className="text-slate-500">•</span>
          <span>{connections.length} connections</span>
        </div>
      </div>
    </div>
  );
};
