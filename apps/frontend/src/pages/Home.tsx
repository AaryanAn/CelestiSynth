import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { UploadCard } from '../components/UploadCard';
import { AnalysisPanel } from '../components/AnalysisPanel';
import { ComposeButton } from '../components/ComposeButton';
import { Player } from '../components/Player';
import { MappingLegend } from '../components/MappingLegend';
import { GalaxyBackground } from '../components/GalaxyBackground';
import { ConstellationMode } from '../components/ConstellationMode';
import { GalaxyMixer, MixerParameters } from '../components/GalaxyMixer';
import { ExplainabilityPanel } from '../components/ExplainabilityPanel';
import { CosmicVisualization } from '../components/CosmicVisualization';
import { analyzeImage, generateAudio, remixAudio, recommendMusic } from '../lib/api';
import { Analysis, GenerateResponse, CurateResponse, CuratorPrefs } from '../lib/types';
import { ListeningGuide } from '../components/ListeningGuide';

export const Home: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRemixing, setIsRemixing] = useState(false);
  const [isCurating, setIsCurating] = useState(false);
  const [audioResponse, setAudioResponse] = useState<GenerateResponse | null>(null);
  const [recommendation, setRecommendation] = useState<CurateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showConstellation, setShowConstellation] = useState(false);
  const [mixerParams, setMixerParams] = useState<MixerParameters>({
    moodIntensity: 0.5,
    brightness: 0.5,
    complexity: 0.5,
    cosmicEnergy: 0.5
  });
  const [prefs, setPrefs] = useState<CuratorPrefs>({ length_minutes: 30, platform: 'spotify', seed: 42 });

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setAnalysis(null);
    setAudioResponse(null);
    setRecommendation(null);
    setError(null);
    
    // Auto-analyze the image
    setIsAnalyzing(true);
    try {
      const result = await analyzeImage(file);
      setAnalysis(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setAnalysis(null);
    setAudioResponse(null);
    setError(null);
  };

  const handleCompose = async () => {
    if (!analysis) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      console.log('Starting audio generation with analysis:', analysis);
      const response = await generateAudio({
        analysis,
        render: {
          duration_ms: 15000,
          format: 'mp3'
        }
      });
      console.log('Audio generation response:', response);
      setAudioResponse(response);
    } catch (err) {
      console.error('Audio generation error:', err);
      setError(err instanceof Error ? err.message : 'Audio generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCurate = async () => {
    if (!analysis) return;
    setIsCurating(true);
    setError(null);
    try {
      const response = await recommendMusic({
        analysis,
        prefs
      });
      setRecommendation(response);
    } catch (err) {
      console.error('Recommendation error:', err);
      setError(err instanceof Error ? err.message : 'Recommendation failed');
    } finally {
      setIsCurating(false);
    }
  };

  const handleRemixRecommendations = async () => {
    if (!analysis) return;
    const newSeed = Math.floor(Math.random() * 1_000_000);
    setPrefs(prev => ({ ...prev, seed: newSeed }));
    setIsCurating(true);
    setError(null);
    try {
      const response = await recommendMusic({
        analysis,
        prefs: { ...prefs, seed: newSeed }
      });
      setRecommendation(response);
    } catch (err) {
      console.error('Recommendation error:', err);
      setError(err instanceof Error ? err.message : 'Recommendation failed');
    } finally {
      setIsCurating(false);
    }
  };

  const handleRemix = async () => {
    if (!analysis) return;
    
    setIsRemixing(true);
    setError(null);
    
    try {
      console.log('Starting remix generation...');
      const response = await remixAudio({
        analysis,
        render: {
          duration_ms: 15000,
          format: 'mp3'
        }
      });
      
      console.log('Remix generation response:', response);
      setAudioResponse(response);
    } catch (err) {
      console.error('Remix generation error:', err);
      setError(err instanceof Error ? err.message : 'Remix generation failed');
    } finally {
      setIsRemixing(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Animated Galaxy Background */}
      <GalaxyBackground 
        isPlaying={audioResponse !== null} 
        tempo={audioResponse?.params.tempo_bpm || 60}
      />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <Hero />
        
        <div className="space-y-8">
          {/* Upload Section */}
          <UploadCard
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
            onClear={handleClear}
          />
          
          {/* Error Display */}
          {error && (
            <div className="glass-effect rounded-2xl p-6 border border-red-500/30 bg-red-500/10">
              <p className="text-red-300">{error}</p>
            </div>
          )}
          
          {/* Analysis Section */}
          {isAnalyzing && (
            <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
              <div className="flex items-center justify-center h-32">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 border-2 border-cosmic-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-slate-300">Analyzing cosmic image<span className="loading-dots"></span></span>
                </div>
              </div>
            </div>
          )}
          
          {analysis && (
            <AnalysisPanel analysis={analysis} />
          )}
          
          {/* Compose Section */}
          {analysis && !audioResponse && !recommendation && (
            <div className="glass-effect rounded-2xl p-6 cosmic-border cosmic-glow">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-200 mb-2">Choose Your Cosmic Experience</h2>
                <p className="text-slate-400">Generate custom audio or discover curated music</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={handleCompose}
                  disabled={isGenerating}
                  className={`py-4 px-6 rounded-lg font-medium transition-all duration-300 ${
                    isGenerating
                      ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:scale-105'
                  }`}
                >
                  {isGenerating ? 'Generating cosmic track…' : '🎵 Generate Custom Audio'}
                </button>
                
                <button
                  onClick={handleCurate}
                  disabled={isCurating}
                  className={`py-4 px-6 rounded-lg font-medium transition-all duration-300 ${
                    isCurating
                      ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105'
                  }`}
                >
                  {isCurating ? 'Curating recommendations…' : '🎼 Discover Music Guide'}
                </button>
              </div>
            </div>
          )}
          
          {/* Results Section */}
          {audioResponse && (
            <div className="space-y-6">
              {/* Constellation Mode Toggle */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-200">Cosmic Soundscape</h2>
                <button
                  onClick={() => setShowConstellation(!showConstellation)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all transform hover:scale-105"
                >
                  {showConstellation ? 'Hide' : 'Show'} Constellation
                </button>
              </div>

              {/* Constellation Visualization */}
              {showConstellation && selectedFile && (
                <div className="h-64">
                  <ConstellationMode
                    imageUrl={URL.createObjectURL(selectedFile)}
                    isActive={showConstellation}
                    className="h-full"
                  />
                </div>
              )}

              <Player
                audioUrl={audioResponse.audio_url}
                params={audioResponse.params}
                poeticCaption={audioResponse.poetic_caption}
                onRemix={handleRemix}
                isRemixing={isRemixing}
              />
              
              {/* Cosmic Visualization */}
              <CosmicVisualization
                visualizationUrl={audioResponse.cosmic_visualization_url}
              />
              
              {/* Galaxy Mixer */}
              <GalaxyMixer
                onParametersChange={setMixerParams}
                initialParams={mixerParams}
                isGenerating={isGenerating || isRemixing}
              />
              
              {/* Explainability Panel */}
              <ExplainabilityPanel
                analysis={analysis!}
                response={audioResponse}
              />
              
              <MappingLegend
                analysis={analysis!}
                response={audioResponse}
              />
            </div>
          )}

          {/* Listening Guide section (Curator Mode) */}
          {recommendation && (
            <ListeningGuide
              recommendation={recommendation}
              onRemix={handleRemixRecommendations}
              isRemixing={isCurating}
            />
          )}
        </div>
      </div>
    </div>
  );
};
