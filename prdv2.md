# 🌠 CelestiSynth v2 — Prize Strategy & Feature Implementation Steps

This guide outlines **everything to build, integrate, and polish** CelestiSynth to maximize your chances of winning at **HackTX 2025**, according to the official prize tracks and judging criteria:contentReference[oaicite:0]{index=0}.

---

## 🏁 Phase 1 – Finalize Core Product

### ✅ 1. Core Flow (MVP)
**Goal:** Upload → AI Analysis → Generate Audio → Play/Download  
**Steps**
1. Set up FastAPI backend for Gemini Vision analysis + pydub audio generation.  
2. Implement React frontend with drag-drop upload and live analysis results.  
3. Generate 15 s ambient track based on brightness, mood, and color.  
4. Add basic waveform playback (Wavesurfer.js) and MP3 download.  

---

## 🌌 Phase 2 – Sound Engine Enhancements

### 🔉 1. Improve Audio Quality
- Add pink noise + low drone layers for depth.  
- Apply LFO on volume and filter for motion.  
- Use FFT convolution reverb with cathedral IR.  
- Introduce stereo widening & gentle compression.  

### 🎼 2. AI Compositional Depth
- Ask Gemini for 4-chord progressions (`major`, `minor`, `dorian`, etc.).  
- Map colors to instrument families and brightness to tempo.  
- Add melodic arpeggio and binaural panning.  

---

## ✨ Phase 3 – Celestial UX & Visual Design

### 🌠 1. Galaxy UI Overhaul → *Best Design Track*
- Use Tailwind + Framer Motion for animated gradient transitions.  
- Parallax starfield background (Three.js or Canvas).  
- “Constellation Mode” draws glowing lines between bright points of the image.  
- Dark-to-light shift as music brightens.  

### 🎛 2. Interactive Galaxy Mixer → *Best Human Intelligence Track*
- Sliders for Mood Intensity, Brightness, Complexity.  
- Real-time sound updates from user input + AI refinement.  

---

## 🧠 Phase 4 – AI Narrative and Storytelling

### 🪐 1. Gemini Poetic Captions
> Prompt: “Write a two-line cosmic caption describing this image and its sound.”

Display caption above the player; fade in during intro.

### 🔊 2. ElevenLabs Narration
- Feed Gemini caption to ElevenLabs API.  
- Mix voice-over into intro (10 s fade-in).  
- Add “Mute Voice” toggle on UI.  

### 💬 3. Explainability Panel
Show mapping summary: “Mood → Scale, Brightness → Pitch Range, Hue → Timbre.”  
→ Increases transparency and judge appeal.  

---

## ☁️ Phase 5 – Technical Integrations

### ⚙️ 1. Google Gemini API → *Best Use of Gemini*
- Vision for mood/color analysis.  
- Text for caption and chord progressions.  

### 🔈 2. Cloudflare Workers AI → *Best AI App w/ Cloudflare*
- Host FastAPI logic on Workers AI.  
- Store audio in Cloudflare R2 and cache Gemini responses in KV.  

### ☁️ 3. DigitalOcean Gradient → *Best Use of DigitalOcean AI*
- Offload audio generation to Gradient endpoint for GPU speed.  

### 🧩 4. ARM Device Demo → *Best Use of ARM*
- Deploy lite version on Raspberry Pi 5 (ARM64).  
- Show real-time audio rendering on hardware.  

### 🌐 5. Public Launch → *.Tech Domain Track*
- Deploy frontend on Vercel or Cloudflare Pages.  
- Domain: **celestisynth.tech** (using HACKTX25 MLH code).  
- Add gallery of public soundscapes.  

---

## 🎶 Phase 6 – Advanced Features for *Best Overall*

### 🌌 1. Multi-Image “Galactic Symphony”
- Upload multiple images → auto-blend tracks with crossfade.  
- Transition visual background between images.  

### 🌍 2. Galaxy Gallery / Community Mode
- Public grid of user-generated soundscapes.  
- Each star = one composition; click to listen + read AI caption.  

### 🎵 3. MIDI Export for Creators
- Save generated composition as MIDI for DAW remixing.  

### 🛰 4. Educational Mode
- Show science context (e.g., “This is the Orion Nebula, 2.6 kly away”).  
- Pull facts from NASA API based on image name.  

---

## 🎤 Phase 7 – Pitch and Demo Preparation (*Best Pitch*)

**Target Time:** 2 min  
**Structure**
1. 0:00 – 0:10 → Intro + tagline (*“Hear the Universe Sing”*).  
2. 0:10 – 0:30 → Upload JWST image → Gemini analysis.  
3. 0:30 – 1:00 → Play generated sound + constellation animation.  
4. 1:00 – 1:30 → Explain mapping panel + user interaction.  
5. 1:30 – 1:50 → Narration and caption fade-in.  
6. 1:50 – 2:00 → Close with quote: > “Every photon has a story — CelestiSynth lets it speak.”  

---

## 🧩 Repo Structure Update

celestisynth/
├─ backend/
│ ├─ main.py
│ ├─ audio_engine.py
│ ├─ gemini_api.py
│ ├─ elevenlabs_narrator.py
│ └─ utils/
├─ frontend/
│ ├─ src/
│ │ ├─ components/
│ │ ├─ pages/
│ │ ├─ hooks/
│ │ └─ assets/
│ └─ vite.config.ts
├─ docs/
│ ├─ CelestiSynth_PRD.md
│ ├─ CelestiSynth_Design_Tech.md
│ └─ CelestiSynth_v2_Winning_Steps.md
└─ requirements.txt

yaml
Copy code

---

## 🕒 Timeline (~6 Hours Total)

| Time | Task | Output |
|------|------|---------|
| 0 – 1 h | Improve sound engine (LFO, reverb, noise) | More immersive audio |
| 1 – 2 h | Add Gemini caption + voice layer | Human touch |
| 2 – 3 h | Upgrade UI (starfield, constellation) | Visual wow factor |
| 3 – 4 h | Add Galaxy Mixer + mapping panel | Human AI interaction |
| 4 – 5 h | Cloudflare/Domain deployment | Eligible for infra tracks |
| 5 – 6 h | Polish pitch video + Devpost | Submission-ready |

---

## 🏆 Final Submission Checklist (*Sunday 11 AM*)

- ✅ Deployed website (celestisynth.tech)  
- ✅ GitHub repo with README + demo screenshots  
- ✅ Devpost submission (tagged for Gemini, Cloudflare, ElevenLabs, .Tech)  
- ✅ 2-minute pitch video upload  
- ✅ Live demo tested for judging (2 PM–5 PM Sunday)  

---

### 💡 Tagline for Judges
> “CelestiSynth translates the cosmos into music — a symphony of light, sound, and AI.”  

---

**Created by:** *Aaryan R. Anand*  
**For:** *HackTX 2025 – Freetail Hackers*  
**Last Updated:** 2025-10-18

