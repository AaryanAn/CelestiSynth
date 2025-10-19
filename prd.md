# 🌠 CelestiSynth — Product Requirements Document (PRD)

---

## 1. Overview

**Project Name:** CelestiSynth  
**Theme:** *Build Beyond the Stars, One Story at a Time* (HackTX 2025)  
**Creator:** Aaryan R. Anand  
**Type:** Full-stack web application (React + FastAPI)  
**Goal:** Transform astronomical images into unique, ambient soundscapes using AI analysis and algorithmic music generation.

---

## 2. Problem Statement

Astronomy often feels distant—vast visuals but no sensory connection beyond sight. CelestiSynth bridges that gap by letting users *hear* the universe. It uses AI to interpret the emotional tone, color palette, and complexity of astronomical images, then translates those features into a personalized soundscape.

---

## 3. Objectives

| Goal | Description |
|------|--------------|
| **Celestial Experience** | Enable users to upload any astronomy image and instantly generate a cosmic audio track. |
| **Creativity + Explainability** | Show how visual properties (color, brightness, structure) map to musical parameters (pitch, tempo, timbre). |
| **Polish & Presentation** | Provide a cinematic, easy-to-use interface with clear UX flow for judges and users alike. |
| **Innovation Alignment** | Showcase creative AI (Gemini) + deterministic audio synthesis (pydub) for both *Best Celestial-Themed* and *Best Design* prizes. |

---

## 4. Target Audience

- **Hackathon Judges:** Seeking creativity, polish, and tangible AI integration.
- **Space Enthusiasts & Educators:** People who love astronomy, want interactive experiences.
- **Artists & Students:** Creators exploring new ways to represent data musically.

---

## 5. Key Features

| Feature | Description | Priority |
|----------|--------------|----------|
| **Image Upload & Preview** | Drag-drop astronomy image, preview instantly. | ✅ MVP |
| **Gemini Vision Analysis** | Extract mood, color palette, and objects. | ✅ MVP |
| **Sound Generation Engine** | Generate 15s ambient audio via pydub synthesis. | ✅ MVP |
| **Mapping Explanation Panel** | Show how visual → musical properties map. | ⚙️ Stretch |
| **Waveform Player (Wavesurfer.js)** | Interactive playback visualization. | ⚙️ Stretch |
| **Poetic Blurb** | Gemini-generated description overlay. | ⚙️ Stretch |
| **Download / Share** | MP3 export and link generation. | ⚙️ Stretch |

---

## 6. Success Metrics

| Metric | Target |
|---------|--------|
| **Demo time** | < 2 minutes |
| **Sound generation latency** | < 2 seconds |
| **Usability** | Intuitive single-page upload → compose flow |
| **Perceived polish** | Feels like a real app, not a prototype |

---

## 7. Scope Definition

### In-Scope
- FastAPI backend with Gemini API + pydub.
- React frontend with upload, analysis, and playback.
- Visual → music mapping explanation.
- Demo-ready MVP for judging.

### Out-of-Scope
- Full database / user authentication.
- Long-term storage of user data.
- Multi-user concurrency or scaling infra.

---

## 8. MVP Flow

1. Upload image  
2. Gemini analysis (mood, colors, objects, brightness, complexity)  
3. Server synthesizes 15s soundscape  
4. User hears and downloads result  
5. (Optional) Display mapping explanation

---

## 9. Non-Functional Requirements

| Category | Requirement |
|-----------|--------------|
| **Performance** | End-to-end generation < 10 seconds |
| **Security** | Restrict file upload types & size (< 10MB) |
| **Reliability** | Default fallback audio if synthesis fails |
| **Portability** | Runs locally or deploys to Vercel + Railway |
| **Scalability** | Stateless backend; future S3 integration possible |

---

## 10. Demo Strategy

1. Upload *Pillars of Creation (JWST)* → instant AI analysis.  
2. Click “Compose” → see live loading text: *“Translating starlight into sound…”*  
3. Audio plays with waveform + color badges.  
4. Explain mapping panel.  
5. End with tagline:  
   > *“Each image becomes its own song. Hear the universe.”*

---

## 11. Deliverables

| Deliverable | Description |
|--------------|--------------|
| **Functional Web App** | Working React + FastAPI full-stack deployment |
| **Demo Video (≤2min)** | Polished screen recording with narration |
| **GitHub Repo** | Public with docs and instructions |
| **Presentation Slide (Optional)** | Theme-aligned summary for judging |

---

## 12. Timeline (Hackathon Day Plan)

| Time | Task |
|------|------|
| 0h – 1h | Backend setup, Gemini integration |
| 1h – 2h | Audio synthesis implementation |
| 2h – 3h | React upload + API calls |
| 3h – 4h | Audio playback + UI polish |
| 4h – 5h | Mapping panel + styling |
| 5h – 6h | Demo recording & submission |

---

## 13. Risk Mitigation

| Risk | Mitigation |
|------|-------------|
| Gemini API timeout | Retry + fallback defaults |
| Audio generation too slow | Pre-mix pad template as backup |
| JSON parse failure | Use regex / `try-except` for fallback |
| Frontend latency | Lazy-load audio player |

---

## 14. Judging Alignment

| Prize Category | Why CelestiSynth Fits |
|----------------|------------------------|
| **Best Celestial-Themed** | Transforms space imagery into cosmic sound |
| **Best Design** | Cinematic, minimalist interface |
| **Best Use of Gemini API** | Vision model drives sound generation |
| **Best Overall** | Unique, memorable, and finished experience |

---

## 15. Future Extensions

- Multi-image “galactic symphony”
- ElevenLabs narration: “The sound of your galaxy…”
- Spotify playlist export
- Cloud render queue

---

**Author:** Aaryan R. Anand  
**HackTX 2025 Submission**  
“*Hear the Music of the Cosmos.*”

---
