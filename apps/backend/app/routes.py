from fastapi import APIRouter, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
import os
import uuid
from typing import Dict, Any

from .models import (
    Analysis,
    GenerateRequest,
    GenerateResponse,
    HealthResponse,
    CurateRequest,
    CurateResponse,
)
from .services.gemini_client import analyze_image_bytes, generate_poetic_caption
from .services.cosmic_visualizer import generate_cosmic_visualization
from .utils.image_metrics import compute_metrics
from .services.mapping import map_analysis_to_params
from .services.audio_engine import synthesize_audio
from .services.gemini_curator import curate_from_analysis

router = APIRouter()

@router.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(ok=True)

@router.post("/analyze", response_model=Analysis)
async def analyze_image(image: UploadFile = File(...)):
    """Analyze an astronomy image and extract mood, colors, objects, and metrics"""
    try:
        # Validate file type
        if not image.content_type or not image.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        
        # Read image bytes
        img_bytes = await image.read()
        
        # Limit file size (10MB)
        if len(img_bytes) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="Image too large (max 10MB)")
        
        # Get Gemini analysis
        vision_data = analyze_image_bytes(img_bytes)
        
        # Compute local metrics
        metrics = compute_metrics(img_bytes)
        
        # Combine results
        analysis = Analysis(
            mood=vision_data.get("mood", ["mysterious"]),
            colors=vision_data.get("colors", ["blue"]),
            objects=vision_data.get("objects", []),
            description=vision_data.get("description", "A cosmic scene."),
            metrics=metrics
        )
        
        return analysis
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@router.post("/generate", response_model=GenerateResponse)
async def generate_audio(request: GenerateRequest):
    """Generate audio from analysis results"""
    try:
        print(f"Starting audio generation for analysis: {request.analysis}")
        
        # Map analysis to audio parameters
        params = map_analysis_to_params(request.analysis)
        print(f"Mapped parameters: {params}")
        
        # Generate audio
        duration_ms = request.render.get("duration_ms", 15000)
        print(f"Generating audio with duration: {duration_ms}ms")
        
        audio_segment = synthesize_audio(params, duration_ms=duration_ms)
        print(f"Audio generated successfully, length: {len(audio_segment)}ms")
        
        # Save audio file
        track_id = str(uuid.uuid4())
        tracks_dir = os.path.join(os.path.dirname(__file__), "..", "tracks")
        os.makedirs(tracks_dir, exist_ok=True)
        
        audio_path = os.path.join(tracks_dir, f"{track_id}.mp3")
        print(f"Saving audio to: {audio_path}")
        
        # Export with explicit parameters
        audio_segment.export(
            audio_path, 
            format="mp3",
            bitrate="128k",
            parameters=["-ac", "2"]  # Stereo
        )
        
        # Check file size
        file_size = os.path.getsize(audio_path)
        print(f"Audio saved successfully, file size: {file_size} bytes")
        
        # Generate poetic caption
        print("Generating poetic caption...")
        poetic_caption = generate_poetic_caption(request.analysis.dict())
        print(f"Generated caption: {poetic_caption}")
        
        # Generate cosmic visualization
        print("Generating cosmic visualization...")
        cosmic_viz_url = generate_cosmic_visualization(request.analysis.dict(), params)
        print(f"Generated visualization: {cosmic_viz_url}")
        
        # Return response
        audio_url = f"/tracks/{track_id}.mp3"
        
        return GenerateResponse(
            audio_url=audio_url,
            params=params,
            poetic_caption=poetic_caption,
            cosmic_visualization_url=cosmic_viz_url
        )
        
    except Exception as e:
        print(f"Audio generation error: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Audio generation failed: {str(e)}")

@router.post("/remix", response_model=GenerateResponse)
async def remix_audio(request: GenerateRequest):
    """Generate a remix of the same analysis with new random seed"""
    try:
        print(f"Starting REMIX generation for analysis: {request.analysis}")
        
        # Force a new random seed by adding timestamp to the analysis
        import time
        remix_analysis = request.analysis.copy()
        remix_analysis.description = f"{request.analysis.description} (remix {int(time.time())})"
        
        # Map analysis to audio parameters (will get new random seed)
        params = map_analysis_to_params(remix_analysis)
        print(f"Remix parameters: {params}")
        
        # Generate audio
        duration_ms = request.render.get("duration_ms", 15000)
        print(f"Generating remix audio with duration: {duration_ms}ms")
        
        audio_segment = synthesize_audio(params, duration_ms=duration_ms)
        print(f"Remix audio generated successfully, length: {len(audio_segment)}ms")
        
        # Save audio file
        track_id = str(uuid.uuid4())
        tracks_dir = os.path.join(os.path.dirname(__file__), "..", "tracks")
        os.makedirs(tracks_dir, exist_ok=True)
        
        audio_path = os.path.join(tracks_dir, f"{track_id}.mp3")
        print(f"Saving remix audio to: {audio_path}")
        
        # Export with explicit parameters
        audio_segment.export(
            audio_path, 
            format="mp3",
            bitrate="128k",
            parameters=["-ac", "2"]  # Stereo
        )
        
        # Check file size
        file_size = os.path.getsize(audio_path)
        print(f"Remix audio saved successfully, file size: {file_size} bytes")
        
        # Generate new poetic caption for remix
        print("Generating remix poetic caption...")
        poetic_caption = generate_poetic_caption(remix_analysis.dict())
        print(f"Generated remix caption: {poetic_caption}")
        
        # Generate cosmic visualization for remix
        print("Generating remix cosmic visualization...")
        cosmic_viz_url = generate_cosmic_visualization(remix_analysis.dict(), params)
        print(f"Generated remix visualization: {cosmic_viz_url}")
        
        # Return response
        audio_url = f"/tracks/{track_id}.mp3"
        
        return GenerateResponse(
            audio_url=audio_url,
            params=params,
            poetic_caption=poetic_caption,
            cosmic_visualization_url=cosmic_viz_url
        )
        
    except Exception as e:
        print(f"Remix generation error: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Remix generation failed: {str(e)}")


@router.post("/recommend", response_model=CurateResponse)
async def recommend_music(request: CurateRequest):
    """Curate music recommendations from analysis results (Curator Mode)"""
    try:
        analysis_dict = request.analysis.dict()
        prefs_dict = request.prefs.dict()

        data = curate_from_analysis(analysis_dict, prefs_dict)
        return CurateResponse(**data)
    except Exception as e:
        print(f"Recommendation error: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Recommendation failed: {str(e)}")
