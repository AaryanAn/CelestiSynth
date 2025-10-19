# 🧪 CelestiSynth v2.0 Testing Guide

## 🚀 Quick Start Testing

### 1. **Access the Application**
- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:8080
- **Health Check**: http://localhost:8080/api/health

### 2. **Test with Sample Images**
Use the images in `sample_images/` directory:
- `100220_MT_astro-music_feat.webp` - Good for testing
- `alex-shuper-_NSXAV0e2X8-unsplash.jpg` - High quality space image
- `bryan-goff-f7YQo-eYHdM-unsplash.jpg` - Another great test image

## 🎯 Complete Feature Testing Checklist

### ✅ **Core Flow Testing**
1. **Upload Image**
   - [ ] Drag & drop works
   - [ ] File selection works
   - [ ] Image preview displays
   - [ ] Clear button works

2. **AI Analysis**
   - [ ] Analysis panel appears
   - [ ] Mood, colors, objects detected
   - [ ] Brightness/complexity metrics shown
   - [ ] Loading animation works

3. **Audio Generation**
   - [ ] Compose button triggers generation
   - [ ] Loading state shows "Generating cosmic track..."
   - [ ] Audio generates successfully
   - [ ] Player appears with controls

### ✅ **New v2.0 Features Testing**

#### 🌌 **Animated Galaxy Background**
- [ ] Stars animate in background
- [ ] Animation speeds up when audio plays
- [ ] Stars pulse with music tempo
- [ ] Background is visible behind all content

#### 🔮 **Constellation Mode**
- [ ] "Show Constellation" button appears
- [ ] Clicking toggles constellation visualization
- [ ] Bright points detected in image
- [ ] Lines drawn between connected stars
- [ ] Star count and connection count displayed
- [ ] Purple glow effect on connections

#### 🎛 **Galaxy Mixer**
- [ ] 4 sliders appear: Mood, Brightness, Complexity, Cosmic Energy
- [ ] Sliders have custom purple gradient styling
- [ ] Real-time preview text updates
- [ ] "Reset to Center" button works
- [ ] Live AI processing indicator shows

#### 🧠 **Explainability Panel**
- [ ] "AI Mapping Explanation" panel appears
- [ ] Visual Analysis section shows mood/color/object mapping
- [ ] Generated Parameters section explains audio settings
- [ ] AI Processing Pipeline shows 5-step process
- [ ] Transparency note appears at bottom

#### 🎵 **Enhanced Audio Features**
- [ ] Audio plays without errors
- [ ] 9 layers create rich, layered sound
- [ ] Binaural spatial audio (stars orbit around head)
- [ ] Dynamic reverb (sound expands over time)
- [ ] LFO modulation (breathing motion)
- [ ] Each image sounds different

#### 🌟 **AI Poetry**
- [ ] Unique poetic caption appears above player
- [ ] Caption is different each time (test remix)
- [ ] Poetry is cosmic and mystical
- [ ] Star icon and "Cosmic Poetry" label present

#### 🔄 **Remix Universe**
- [ ] "Remix Universe" button appears
- [ ] Button has purple-to-pink gradient
- [ ] Clicking generates new audio
- [ ] New poetic caption appears
- [ ] Audio parameters change
- [ ] Spinning animation during remix

### ✅ **Cross-Browser Testing**
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers

### ✅ **Performance Testing**
- [ ] Page loads quickly
- [ ] Audio generation completes in <10 seconds
- [ ] No memory leaks during multiple generations
- [ ] Smooth animations at 60fps

## 🎬 **Demo Flow Testing (2-Minute Pitch)**

### **Perfect Demo Sequence:**
1. **0:00-0:10**: Upload `alex-shuper-_NSXAV0e2X8-unsplash.jpg`
   - Say: "Hear the Universe Sing"
   - Show drag & drop interface

2. **0:10-0:30**: Show AI analysis
   - Point out mood detection
   - Show color mapping
   - Highlight object recognition

3. **0:30-1:00**: Generate and play audio
   - Click "Compose Cosmic Track"
   - Show constellation mode
   - Play the generated soundscape

4. **1:00-1:30**: Demonstrate galaxy mixer
   - Adjust sliders in real-time
   - Show live AI preview
   - Explain parameter mapping

5. **1:30-1:50**: Show AI poetry
   - Read the generated caption
   - Click "Remix Universe"
   - Show new poetry appears

6. **1:50-2:00**: Close with tagline
   - "Every photon has a story — CelestiSynth lets it speak"

## 🐛 **Common Issues & Solutions**

### **Backend Issues**
```bash
# If backend won't start:
cd apps/backend
source .venv/bin/activate
pip install -r requirements.txt
export GEMINI_API_KEY=your_key_here
uvicorn app.main:app --reload --port 8080
```

### **Frontend Issues**
```bash
# If frontend won't start:
cd apps/frontend
npm install
npm run dev
```

### **Audio Issues**
- Check browser audio permissions
- Try different browsers
- Check console for CORS errors
- Verify backend is serving audio files

### **Three.js Issues**
- Check browser WebGL support
- Try disabling hardware acceleration
- Check console for WebGL errors

## 📊 **Performance Benchmarks**

### **Expected Performance:**
- **Page Load**: <2 seconds
- **Image Analysis**: <5 seconds
- **Audio Generation**: <10 seconds
- **Remix Generation**: <8 seconds
- **Constellation Detection**: <3 seconds

### **File Size Limits:**
- **Images**: Max 10MB
- **Audio**: 15 seconds, ~128kbps MP3
- **Generated Files**: ~200KB per track

## 🎯 **Judging Criteria Testing**

### **Best Celestial-Themed**
- [ ] Cosmic poetry appears
- [ ] Constellation visualization works
- [ ] Dynamic reverb expands like universe
- [ ] Celestial UI with galaxy background

### **Best Design**
- [ ] Interactive galaxy mixer works
- [ ] Glass effects and gradients look good
- [ ] Responsive design on mobile
- [ ] Smooth animations throughout

### **Best Use of AI**
- [ ] Gemini analysis is accurate
- [ ] AI poetry is unique each time
- [ ] Explainability panel is comprehensive
- [ ] Real-time AI preview works

### **Most Creative**
- [ ] Visual-to-audio mapping is clear
- [ ] 9-layer synthesis creates rich sound
- [ ] Binaural audio creates 3D effect
- [ ] Each image sounds completely different

## 🏆 **Final Checklist Before Judging**

- [ ] All features work on demo laptop
- [ ] Internet connection is stable
- [ ] Audio plays through speakers/headphones
- [ ] Sample images are ready
- [ ] 2-minute pitch is rehearsed
- [ ] Backup plan ready (screenshots/video)
- [ ] Domain is deployed (celestisynth.tech)

## 🎤 **Demo Tips**

1. **Use headphones** for best binaural audio experience
2. **Have sample images ready** in a folder
3. **Practice the 2-minute flow** multiple times
4. **Prepare backup screenshots** in case of technical issues
5. **Know your talking points** for each feature
6. **Emphasize the AI transparency** - judges love explainability

---

**Ready to win HackTX 2025!** 🚀✨
