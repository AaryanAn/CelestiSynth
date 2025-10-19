from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from fastapi import UploadFile

class Analysis(BaseModel):
    mood: List[str]
    colors: List[str]
    objects: List[str]
    description: str
    metrics: Dict[str, float]

class GenerateRequest(BaseModel):
    analysis: Analysis
    render: Dict[str, Any]

class GenerateResponse(BaseModel):
    audio_url: str
    waveform_peaks: Optional[List[float]] = None
    params: Dict[str, Any]
    poetic_caption: str
    cosmic_visualization_url: Optional[str] = None

class HealthResponse(BaseModel):
    ok: bool

# ---- Curator Mode models ----

class CuratorPrefs(BaseModel):
    length_minutes: int = 30
    platform: str = "spotify"
    seed: int = 42

class CurateRequest(BaseModel):
    analysis: Analysis
    prefs: CuratorPrefs

class Mix(BaseModel):
    title: str
    vibe: List[str]
    tempo_bpm: List[int]
    era: List[str]
    instruments: List[str]
    queries: List[str]

class CurateResponse(BaseModel):
    caption: str
    mixes: List[Mix]
    global_queries: List[str]
    metadata: Dict[str, Any]
