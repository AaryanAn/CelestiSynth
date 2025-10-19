from typing import Dict, Any, List
import random

# Lookup tables for mapping visual features to musical parameters
HUE_TIMBRE = {
    "blue": "airy_pad",
    "red": "warm_strings", 
    "cyan": "glass_bell",
    "green": "soft_pluck",
    "magenta": "choir_pad",
    "yellow": "analog_pad",
    "purple": "mystic_pad",
    "orange": "warm_pad"
}

MOOD_SCALE = {
    "serene": "major7",
    "calm": "major7",
    "peaceful": "major7",
    "warm": "lydian",
    "majestic": "major",
    "grand": "major",
    "mysterious": "dorian",
    "dark": "natural_minor",
    "ominous": "natural_minor",
    "alive": "mixolydian",
    "energetic": "mixolydian"
}

def select_scale(moods: List[str]) -> str:
    """Select musical scale based on mood adjectives"""
    mood_lower = [m.lower() for m in moods]
    
    for mood in mood_lower:
        if mood in MOOD_SCALE:
            return MOOD_SCALE[mood]
    
    # Default to dorian for mysterious/unknown moods
    return "dorian"

def hue_to_timbre(colors: List[str]) -> str:
    """Select timbre based on dominant color"""
    for color in colors:
        color_lower = color.lower()
        if color_lower in HUE_TIMBRE:
            return HUE_TIMBRE[color_lower]
    
    # Default to airy_pad for blue/space themes
    return "airy_pad"

def map_analysis_to_params(analysis) -> Dict[str, Any]:
    """Map analysis results to audio generation parameters"""
    import numpy as np
    import hashlib
    
    # Extract metrics
    brightness = analysis.metrics.get("brightness_avg", 0.5)
    complexity = analysis.metrics.get("complexity", 0.5)
    moods = [m.lower() for m in analysis.mood]
    colors = [c.lower() for c in analysis.colors]
    objects = [o.lower() for o in analysis.objects]
    
    print(f"Mapping analysis: brightness={brightness}, complexity={complexity}, moods={moods}, colors={colors}, objects={objects}")

    # Create a deterministic but unique seed based on image content
    content_hash = hashlib.md5(f"{moods}{colors}{objects}{brightness}{complexity}".encode()).hexdigest()
    random.seed(int(content_hash[:8], 16))  # Use first 8 chars as seed
    
    # More diverse scale selection based on mood with random variation
    scale_options = []
    if any(k in moods for k in ["dark","mysterious","ominous"]): 
        scale_options = ["natural_minor", "dorian", "pentatonic"]
    elif any(k in moods for k in ["majestic","grand","triumphant"]): 
        scale_options = ["major", "lydian", "major7"]
    elif any(k in moods for k in ["serene","calm","peaceful"]): 
        scale_options = ["major7", "major", "lydian"]
    elif any(k in moods for k in ["alive","energetic","dynamic"]): 
        scale_options = ["mixolydian", "major", "dorian"]
    elif any(k in moods for k in ["warm","bright","cheerful"]):
        scale_options = ["major", "lydian", "major7"]
    else: 
        scale_options = ["dorian", "natural_minor", "mixolydian"]
    
    scale = random.choice(scale_options)

    # Much more dramatic tempo variation with randomness
    base_tempo = 40
    if any(k in moods for k in ["energetic","alive","dynamic"]):
        base_tempo = 70  # Much faster
    elif any(k in moods for k in ["serene","calm","peaceful"]):
        base_tempo = 35  # Much slower
    elif any(k in moods for k in ["majestic","grand"]):
        base_tempo = 55  # Moderate for majestic
    elif any(k in moods for k in ["dark","mysterious"]):
        base_tempo = 45  # Slow for dark
    
    # Add random variation to make each generation unique
    tempo_variation = random.uniform(-12, 12)  # ±12 BPM variation
    tempo_bpm = int(base_tempo + complexity * 30 + tempo_variation)  # 30-100 BPM range
    tempo_bpm = max(30, min(100, tempo_bpm))  # Clamp to reasonable range
    
    # Much more dramatic pitch variation with randomness
    base_pitch = 440.0
    if any(k in moods for k in ["majestic","grand","bright"]):
        base_pitch = 520.0  # Much higher for majestic
    elif any(k in moods for k in ["dark","mysterious","ominous"]):
        base_pitch = 320.0  # Much lower for dark
    elif any(k in moods for k in ["energetic","alive"]):
        base_pitch = 480.0  # Higher for energetic
    elif any(k in moods for k in ["serene","calm"]):
        base_pitch = 400.0  # Lower for calm
    
    # Add random pitch variation
    pitch_variation = random.uniform(-60, 60)  # ±60 Hz variation
    pitch_center_hz = base_pitch + (brightness - 0.5) * 120.0 + pitch_variation  # Much more variation
    pitch_center_hz = max(200, min(800, pitch_center_hz))  # Clamp to reasonable range
    
    # Add random gain variation
    gain_variation = random.uniform(-3, 3)  # ±3 dB variation
    
    print(f"Mapped to: scale={scale}, tempo={tempo_bpm}, pitch={pitch_center_hz}, seed={content_hash[:8]}")

    return {
        "scale": scale,
        "timbres": ["pad"],
        "tempo_bpm": tempo_bpm,
        "pitch_center_hz": pitch_center_hz,
        "objects": analysis.objects,
        "brightness_avg": brightness,
        "mood": moods,
        "colors": colors,
        "description": analysis.description,
        "complexity": complexity,
        "gain_db": -6.0 + brightness * 4.0 + gain_variation,
        "random_seed": content_hash[:8]  # For debugging
    }
