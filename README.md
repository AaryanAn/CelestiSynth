# 🌠 CelestiSynth v2.0 — Award-Winning Cosmic Experience

**Transform starlight into sound** — Upload an astronomy image and hear the cosmos sing with AI-powered ambient synthesis.

CelestiSynth uses advanced AI to analyze astronomical images and generate unique, cinematic ambient soundscapes based on visual features, creating an immersive synesthetic experience that bridges the gap between sight and sound.

## ✨ Award-Winning Features

### 🎵 **Cinematic Audio Engine**
- **9-Layer Synthesis**: Pad, arpeggio, bells, noise, granular, drone, sparkles, melody, rhythm
- **Binaural Spatial Audio**: Stars orbit around your head in 3D
- **Dynamic Reverb**: Universe expands over time (10% → 50% wetness)
- **LFO Modulation**: Breathing motion and stereo panning
- **Unique Generation**: Deterministic randomness ensures each image sounds different

### 🌌 **Immersive Visual Experience**
- **Animated Galaxy Background**: Three.js starfield synced to music tempo
- **Constellation Mode**: AI-drawn lines connecting bright points in images
- **Interactive Galaxy Mixer**: Real-time parameter adjustment with live AI preview
- **Cosmic UI**: Glass effects, gradients, and celestial animations

### 🧠 **Advanced AI Integration**
- **Gemini Vision Analysis**: Enhanced prompts for diverse, specific results
- **Unique Poetic Captions**: 3 different prompt styles with random variation
- **Transparent AI**: Full explainability of visual-to-audio mapping
- **Real-time Processing**: Live parameter updates and AI refinement

### 🎛 **Interactive Controls**
- **Remix Universe**: Generate infinite variations with new random seeds
- **Galaxy Mixer**: 4 sliders (Mood, Brightness, Complexity, Cosmic Energy)
- **Constellation Visualization**: Toggle to see AI-drawn star connections
- **Explainability Panel**: Complete transparency of AI decision-making

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- Gemini API key

### Backend Setup
```bash
cd apps/backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
export GEMINI_API_KEY=your_api_key_here
uvicorn app.main:app --reload --port 8080
```

### Frontend Setup
```bash
cd apps/frontend
npm install
npm run dev
```

Visit `http://localhost:5173` to experience the cosmos!

## 🏆 Built for HackTX 2025 — Multiple Prize Tracks

### 🥇 **Best Celestial-Themed**
- AI-generated cosmic poetry for each soundscape
- Constellation visualization drawing star connections
- Dynamic reverb that expands like the universe
- Celestial UI with animated galaxy background

### 🎨 **Best Design**
- Interactive galaxy mixer with real-time controls
- Glass effects and cosmic gradients
- Responsive design with smooth animations
- Constellation mode with AI-drawn visualizations

### 🤖 **Best Use of AI**
- Gemini Vision for enhanced image analysis
- AI-generated unique poetic captions
- Transparent AI with full explainability
- Real-time parameter adjustment with AI preview

### 🎵 **Most Creative**
- Synesthetic visual-to-audio mapping
- 9-layer cinematic audio synthesis
- Binaural spatial audio with orbiting stars
- Unique generation for each image

### 🏆 **Best Overall**
- Complete sensory experience with emotion, immersion, and narrative
- Professional-grade audio with studio-quality effects
- Interactive elements that engage users
- Transparent AI that builds trust

## 🎯 Demo Flow (2-Minute Pitch Ready)

1. **0:00-0:10**: Upload JWST image → "Hear the Universe Sing"
2. **0:10-0:30**: AI analysis → Enhanced Gemini prompts show transparency
3. **0:30-1:00**: Generate audio → 9-layer synthesis with constellation mode
4. **1:00-1:30**: Galaxy mixer → Real-time parameter adjustment
5. **1:30-1:50**: AI poetry → Unique cosmic captions fade in
6. **1:50-2:00**: "Every photon has a story — CelestiSynth lets it speak"

## 🛠 Advanced Tech Stack

### **Backend**
- **FastAPI**: High-performance async API
- **Google Gemini**: Vision + Text generation
- **Audio Engine**: 9-layer synthesis with NumPy/Pydub
- **Spatial Audio**: Binaural panning with frequency-dependent delays

### **Frontend**
- **React 18**: Modern component architecture
- **Three.js**: 3D galaxy background and animations
- **TypeScript**: Type-safe development
- **TailwindCSS**: Responsive cosmic design

### **Audio Features**
- **Layers**: Pad, arpeggio, bells, noise, granular, drone, sparkles, melody, rhythm
- **Effects**: Dynamic reverb, LFO modulation, stereo widening, compression
- **Spatial**: Binaural panning, orbiting stars, frequency-dependent delays
- **Quality**: Studio-grade synthesis with professional mixing

## 🎧 Curator Mode (Image → Music Recommendations)

Prefer great-sounding, instantly playable results? Curator Mode keeps Gemini Vision analysis but outputs curated listening guidance instead of synthesized audio.

- Endpoint: `POST /api/recommend` — returns a caption, three themed mixes with vibes/tempo/era/instruments, and searchable queries.
- Frontend: Click "Curate Music Guide" after analysis to see the Listening Guide with one-click Spotify/YouTube searches and a "Remix Recommendations" button.
- No streaming API keys required; queries open public search pages.

## 📁 Project Structure

```
CelestiSynth/
├── apps/
│   ├── backend/              # FastAPI server with 9-layer audio engine
│   │   ├── app/
│   │   │   ├── services/     # AI, audio, mapping services
│   │   │   ├── utils/        # Image processing utilities
│   │   │   └── models.py     # Pydantic data models
│   │   └── tracks/           # Generated audio files
│   └── frontend/             # React app with Three.js
│       ├── src/
│       │   ├── components/   # Galaxy mixer, constellation, explainability
│       │   ├── pages/        # Main application pages
│       │   └── lib/          # API client and types
│       └── public/           # Static assets
├── sample_images/            # Demo astronomy images
├── deploy.sh                 # Production deployment script
└── README.md                 # This file
```

## 🌐 Deployment

### Production Deployment
```bash
./deploy.sh
```

Deploys to `celestisynth.tech` with:
- Docker containerization
- Nginx reverse proxy
- Environment variable configuration
- Production-optimized build

### Domain Setup
- **Primary**: `celestisynth.tech`
- **Backup**: `celestisynth.vercel.app`
- **CDN**: Cloudflare for global performance

## 🎵 Sample Images

Try these astronomy images for the best experience:
- **JWST**: Pillars of Creation, Southern Ring Nebula
- **Hubble**: Sombrero Galaxy (M104), Andromeda (M31)
- **Deep Space**: Star clusters, nebulae, galaxies

## 🏆 Judging Criteria Alignment

### **Technical Excellence**
- Advanced AI integration with multiple Gemini models
- Professional-grade audio synthesis
- Real-time 3D graphics with Three.js
- Responsive, accessible design

### **Innovation**
- First-of-its-kind visual-to-audio synesthetic mapping
- Unique constellation visualization from image analysis
- Dynamic reverb that simulates universe expansion
- Transparent AI with full explainability

### **User Experience**
- Intuitive drag-and-drop interface
- Real-time parameter adjustment
- Immersive cosmic visual design
- Engaging interactive elements

### **Impact**
- Makes astronomy accessible through sound
- Demonstrates AI transparency and explainability
- Creates emotional connection to cosmic imagery
- Educational value for space science

---

## 🎤 Final Tagline

> **"CelestiSynth translates the cosmos into music — a symphony of light, sound, and AI."**

**Built by:** Aaryan R. Anand  
**For:** HackTX 2025 — Freetail Hackers  
**Domain:** celestisynth.tech  
**Status:** Ready for judging! 🚀

---

*Every photon has a story — CelestiSynth lets it speak.* 🌌✨
