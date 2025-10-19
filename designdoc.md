# 🌠 CelestiSynth — Fullstack Design Document (React + FastAPI)

> **Theme Fit:** *Build Beyond the Stars, One Story at a Time*  
> **Elevator Pitch:** CelestiSynth lets users upload astronomical images and transforms them into immersive 15-second soundscapes, derived from the visual mood, colors, and structure of the cosmos.

---

## 1. System Architecture

```text
┌──────────────────────────┐         ┌──────────────────────────────────┐
│        FRONTEND          │  HTTPS  │              BACKEND             │
│  React + Vite + TS       ├────────▶│  FastAPI (Python)                │
│  TailwindCSS + Wavesurfer│         │  Endpoints: /api/analyze         │
│  Pages:                  │         │             /api/generate        │
│   • Home (Upload/Compose)│         │             /api/health          │
│   • Result (Player/Share)│         │  Services:                       │
└───────────┬──────────────┘         │   • Gemini Vision client         │
            │                        │   • Audio Engine (pydub/numpy)   │
            │                        │   • Color & Mood Mapper (LUTs)   │
            │                        │  Storage: local /tmp or S3 (opt) │
            │                        └──────────────────────────────────┘
            │
            ▼
    Browser Audio Playback
   (Wavesurfer.js waveform)
Architecture Highlights:

React (Vite + TS): clean, modern frontend with instant rebuilds.

TailwindCSS: ensures consistent celestial-themed UI.

FastAPI: lightweight backend with OpenAPI documentation.

Pydub/Numpy: real-time audio synthesis in Python.

Gemini Vision: extracts color/mood/object data from astronomy images.

Stateless design: easy deployment to Vercel + Railway/Fly.io.

2. Data Flow
User uploads image on the frontend.

Frontend → FastAPI sends image to /api/analyze.

Gemini Vision analyzes the image and returns:

Mood adjectives (e.g. serene, mysterious)

Color palette

Objects detected (e.g. galaxy, nebula)

Brightness & complexity (computed locally)

Frontend displays analysis results.

User clicks Compose → frontend POSTs /api/generate.

Backend maps analysis → sound parameters (scale, timbre, tempo, pitch).

Audio generated (pad + arpeggio, optional bells) via pydub.

Result returned with audio_url → frontend player.

3. API Specification
3.1 /api/analyze — POST
Input:

multipart/form-data containing image file.

Output:

json
Copy code
{
  "mood": ["serene", "vast"],
  "colors": ["navy blue", "silver"],
  "objects": ["spiral galaxy"],
  "description": "A quiet galaxy surrounded by interstellar dust.",
  "metrics": {
    "brightness_avg": 0.42,
    "complexity": 0.63
  }
}
3.2 /api/generate — POST
Input:

json
Copy code
{
  "analysis": {...},
  "render": {
    "duration_ms": 15000,
    "seed": 42,
    "format": "mp3"
  }
}
Output:

json
Copy code
{
  "audio_url": "/tracks/123abc.mp3",
  "params": {
    "scale": "A_major7",
    "tempo_bpm": 62,
    "timbres": ["airy_pad"],
    "pitch_center_hz": 465.0
  }
}
3.3 /api/health — GET
Simple uptime check returning { "ok": true }.

4. Mapping Logic (Visual → Audio)
Visual Feature	Music Parameter	Mapping Logic Example
Brightness (avg)	Pitch center (Hz)	440 + (brightness - 0.5) * 200
Dominant Hue	Instrument Timbre	Blue → airy pad; Red → warm strings; Green → soft pluck
Saturation	Gain / intensity	gain_db = -8 + saturation * 10
Mood adjectives	Musical Scale / Mode	Serene → major7; Mysterious → dorian; Dark → minor
Complexity (edges)	Tempo & note density	tempo = 50 + complexity * 40
Objects (galaxy, nebula)	Optional layers (bells/pads)	Galaxy → stereo pad; Nebula → LFO filter; Stars → bell accents

5. Audio Engine Design (Server-Side)
5.1 Structure
Pad Layer: long sustained chords (triads from selected scale)

Arpeggio Layer: notes cycling through the scale degrees

Optional Accent Layer: bell tones if bright/star-dense

5.2 Pseudocode
python
Copy code
def synthesize_audio(params, duration_ms=15000):
    pad = render_pad(params['scale'], params['pitch_center_hz'], duration_ms)
    arp = render_arp(params['scale'], params['pitch_center_hz'], params['tempo_bpm'], duration_ms)
    mix = pad.overlay(arp)
    return mix.fade_in(800).fade_out(1200).normalize()
6. Frontend Architecture
6.1 Pages
Page	Purpose
Home	Upload image → Analyze → Compose
Result	Play generated track + show mapping explanation

6.2 Components
Component	Function
<Hero />	Title banner and intro
<UploadCard />	Drag-and-drop image upload
<AnalysisPanel />	Shows Gemini output
<ComposeButton />	Triggers generation
<Player />	Audio playback with waveform
<MappingLegend />	Displays visual → music mapping
<Toast />	Feedback for success/errors

6.3 Example Flow
Upload → Preview → Click “Analyze”

Analysis appears with tags (mood, colors)

Click “Compose” → generation spinner

Playback with waveform and “Download Track” button

7. Repository Structure
bash
Copy code
celestisynth/
├─ apps/
│  ├─ frontend/                # React + Vite + TS
│  │  ├─ src/components/       
│  │  ├─ src/pages/            
│  │  ├─ src/lib/              
│  │  └─ vite.config.ts
│  └─ backend/                 # FastAPI
│     ├─ app/main.py
│     ├─ app/services/
│     │  ├─ gemini_client.py
│     │  ├─ audio_engine.py
│     │  ├─ mapping.py
│     │  └─ __init__.py
│     └─ app/utils/
│        ├─ image_metrics.py
│        └─ storage.py
├─ docs/
│  ├─ CelestiSynth_PRD.md
│  └─ CelestiSynth_Design.md
└─ README.md
8. Visual & UX Design
Theme: Deep-space minimalism, gradients (from-indigo-600 to-cyan-400)

Typography: Inter / Space Grotesk

Microcopy Examples:

“Translating starlight to sound...”

“Your universe now has a melody.”

“AI interpreted your image as serene and vast — listen below.”

9. Testing Plan
Layer	Test	Expected Result
API	/api/health	200 OK
API	/api/analyze valid image	Returns all JSON fields
API	/api/generate valid request	Returns playable audio_url
Audio	Determinism	Same seed → identical waveform
UI	Upload error	Toast displayed
UX	Loading states	Smooth transitions, no freeze

10. Demo Script
Time	Scene
0:00–0:15	“This is CelestiSynth — hear the universe.”
0:15–0:40	Upload JWST image → instant AI analysis
0:40–1:00	“Gemini found colors navy and silver, mood serene — composing now.”
1:00–1:30	Playback 15-second ambient track with waveform
1:30–1:55	Show mapping panel + optional second example
1:55–2:00	Fade out: “Every photo tells a story. Now, it sings.”

11. Key Technical Decisions
Gemini → JSON Parsing: strict schema to prevent hallucinations.

Server-side audio: ensures consistency, easy export.

Seeded generation: repeatable for reproducibility.

Fallback audio: simple pre-render in case of timeout.

CORS open: localhost development friendly.

Stateless design: easy hackathon deploy.

12. Stretch Goals
Add S3 upload for persistent tracks.

Add Gemini-generated captions: poetic “sound stories.”

Add MIDI export for educational demo.

Add dark/light mode toggle using system theme.

Built with 💫 by Aaryan R. Anand for HackTX 2025