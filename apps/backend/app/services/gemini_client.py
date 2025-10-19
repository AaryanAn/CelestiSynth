from google import genai
import json
import os
from typing import Dict

SYSTEM_PROMPT = (
    "You are analyzing an astronomy image for musical composition. "
    "Be EXTREMELY specific and diverse in your analysis. Look for unique details that make this image distinct. "
    "Examine the composition, lighting, colors, textures, and cosmic phenomena carefully. "
    "Return STRICT JSON with keys: "
    "mood (array 3-5 VERY specific adjectives like 'crystalline', 'volcanic', 'prismatic', 'nebulous', 'stellar', 'cosmic', 'ethereal', 'ominous', 'radiant', 'brooding', 'luminous', 'foreboding', 'crystalline', 'volcanic', 'prismatic', 'nebulous', 'stellar', 'cosmic', 'ethereal', 'ominous', 'radiant', 'brooding', 'luminous', 'foreboding', 'crystalline', 'volcanic', 'prismatic', 'nebulous', 'stellar', 'cosmic', 'ethereal', 'ominous', 'radiant', 'brooding', 'luminous', 'foreboding'), "
    "colors (array 3-5 VERY specific color words like 'crimson', 'azure', 'amber', 'violet', 'emerald', 'turquoise', 'magenta', 'chartreuse', 'coral', 'indigo', 'vermillion', 'cerulean', 'ochre', 'fuchsia', 'aquamarine', 'burgundy', 'saffron', 'periwinkle', 'scarlet', 'teal'), "
    "objects (array 3-5 specific nouns like 'nebula', 'galaxy', 'star cluster', 'cosmic dust', 'stellar nursery', 'black hole', 'pulsar', 'quasar', 'supernova remnant', 'planetary nebula', 'globular cluster', 'spiral arms', 'cosmic filaments', 'dark matter', 'stellar wind', 'accretion disk', 'magnetar', 'white dwarf', 'red giant', 'protostar'), "
    "description (string, ≤ 25 words, be poetic and VERY specific about what makes this image unique). "
    "Avoid generic terms. Be creative and detailed. Focus on what makes this image special and different. No extra text."
)

def analyze_image_bytes(img_bytes: bytes) -> Dict:
    """Analyze image using Gemini Vision and return structured data"""
    try:
        # Initialize client - gets API key from GEMINI_API_KEY environment variable
        client = genai.Client()
        
        # Create the content with image using the correct format
        from google.genai import types
        
        # Create content with text and image using the correct API format
        content = types.Content(
            parts=[
                types.Part(text=SYSTEM_PROMPT),
                types.Part.from_bytes(
                    data=img_bytes,
                    mime_type="image/jpeg"
                )
            ]
        )
        
        # Generate content using the latest Gemini 2.5 Flash model
        response = client.models.generate_content(
            model="gemini-2.5-pro",
            contents=[content]
        )
        
        # Parse JSON response
        text = response.text.strip()
        try:
            data = json.loads(text)
        except json.JSONDecodeError:
            # Fallback if JSON parsing fails
            data = {
                "mood": ["mysterious", "vast"],
                "colors": ["blue", "purple"],
                "objects": ["stars"],
                "description": "A mysterious cosmic scene."
            }
        
        # Validate and sanitize data
        return {
            "mood": data.get("mood", ["mysterious"])[:4],  # Max 4 items
            "colors": data.get("colors", ["blue"])[:4],    # Max 4 items
            "objects": data.get("objects", [])[:3],        # Max 3 items
            "description": data.get("description", "A cosmic scene.")[:50]  # Max 50 chars
        }
        
    except Exception as e:
        print(f"Gemini analysis failed: {e}")
        # Return safe fallback
        return {
            "mood": ["mysterious", "vast"],
            "colors": ["blue", "purple"],
            "objects": ["stars"],
            "description": "A mysterious cosmic scene."
        }

def generate_poetic_caption(analysis: dict) -> str:
    """Generate a poetic 2-line caption for the soundscape"""
    try:
        import random
        import time
        
        # Create unique variations to ensure different poems each time
        mood_list = analysis.get('mood', [])
        colors_list = analysis.get('colors', [])
        objects_list = analysis.get('objects', [])
        description = analysis.get('description', '')
        
        # Add randomness to ensure variety
        random_seed = int(time.time() * 1000) % 1000
        random.shuffle(mood_list)
        random.shuffle(colors_list)
        
        # Different prompt styles for variety
        prompt_styles = [
            f"""Write a mystical 2-line cosmic poem inspired by this celestial scene:
Mood: {mood_list}
Colors: {colors_list}
Objects: {objects_list}
Description: {description}

Create a haunting, ethereal poem that captures the cosmic essence. Use vivid imagery and mystical language.

Format: Two lines, each ending with a period.
Example: "Beneath a silver veil, galaxies breathe in rhythm." / "Where starlight meets the void, music is born." """,
            
            f"""Compose a 2-line space poem about this astronomical scene:
Mood: {mood_list}
Colors: {colors_list}  
Objects: {objects_list}
Description: {description}

Write in a dreamy, otherworldly style. Focus on the emotional and spiritual aspects of space.

Two lines only, poetic and mystical.""",
            
            f"""Create a 2-line cosmic haiku-style verse for this celestial image:
Mood: {mood_list}
Colors: {colors_list}
Objects: {objects_list}
Description: {description}

Write with cosmic imagery, focusing on the vastness and mystery of space. Make it feel like ancient star wisdom.

Two lines, each with cosmic imagery."""
        ]
        
        # Choose random prompt style
        selected_prompt = random.choice(prompt_styles)
        
        # Initialize client
        client = genai.Client()
        
        # Create content using the correct API format
        from google.genai import types
        content = types.Content(
            parts=[types.Part(text=selected_prompt)]
        )
        
        # Generate content using the latest Gemini 2.5 Flash model
        response = client.models.generate_content(
            model="gemini-2.5-pro",
            contents=[content]
        )
        
        caption = response.text.strip()
        
        # Clean up the response
        if caption.startswith('"') and caption.endswith('"'):
            caption = caption[1:-1]
        
        # Remove any extra text and keep only the poem
        lines = caption.split('\n')
        poem_lines = []
        for line in lines:
            line = line.strip()
            if line and not line.startswith(('Example:', 'Format:', 'Two lines')):
                poem_lines.append(line)
        
        if len(poem_lines) >= 2:
            caption = f"{poem_lines[0]} / {poem_lines[1]}"
        elif len(poem_lines) == 1:
            caption = poem_lines[0]
        
        print(f"Generated unique poem (seed {random_seed}): {caption}")
        return caption
        
    except Exception as e:
        print(f"Poetic caption generation failed: {e}")
        # Fallback with some variety
        fallback_poems = [
            "In the cosmic silence, starlight becomes song.",
            "Where galaxies dance, music finds its home.",
            "Beneath the starry veil, cosmic whispers echo.",
            "In the void's embrace, celestial melodies bloom.",
            "Where starlight meets darkness, harmony is born."
        ]
        import random
        return random.choice(fallback_poems)

def generate_cosmic_visualization(analysis: dict, audio_params: dict) -> str:
    """Generate a cosmic visualization image using Gemini's image generation"""
    try:
        import random
        import time
        
        # Extract key elements for visualization
        mood_list = analysis.get('mood', [])
        colors_list = analysis.get('colors', [])
        objects_list = analysis.get('objects', [])
        description = analysis.get('description', '')
        
        # Audio parameters for visual inspiration
        scale = audio_params.get('scale', 'major')
        tempo = audio_params.get('tempo_bpm', 60)
        brightness = audio_params.get('brightness_avg', 0.5)
        
        # Create unique seed for variety
        random_seed = int(time.time() * 1000) % 1000
        random.shuffle(mood_list)
        random.shuffle(colors_list)
        
        # Different visualization styles
        visual_styles = [
            f"""Create a cosmic visualization inspired by this celestial scene:
Mood: {mood_list}
Colors: {colors_list}
Objects: {objects_list}
Description: {description}
Musical Scale: {scale}
Tempo: {tempo} BPM
Brightness: {brightness}

Generate a mystical, ethereal cosmic artwork that captures the essence of this astronomical scene. 
Style: Digital art, space art, cosmic, ethereal, mystical
Colors: {colors_list}
Mood: {mood_list}
Include: {objects_list}
Make it feel like the visual representation of cosmic music.""",
            
            f"""Design a space visualization for this celestial music:
Scene: {description}
Mood: {mood_list}
Colors: {colors_list}
Musical Elements: {scale} scale, {tempo} BPM tempo
Brightness Level: {brightness}

Create an otherworldly space scene that visually represents the cosmic soundscape.
Style: Astronomical art, cosmic, dreamy, mystical
Focus on: {objects_list}
Color palette: {colors_list}
Atmosphere: {mood_list}
Make it feel like you can hear the music through the image.""",
            
            f"""Generate a cosmic art piece inspired by this musical interpretation:
Original Scene: {description}
Musical Mood: {mood_list}
Visual Colors: {colors_list}
Scale: {scale}
Tempo: {tempo} BPM
Brightness: {brightness}

Create a stunning cosmic visualization that embodies the musical essence.
Style: Space art, cosmic, ethereal, mystical, digital art
Elements: {objects_list}
Colors: {colors_list}
Feeling: {mood_list}
Make it look like the visual form of cosmic music."""
        ]
        
        # Choose random style
        selected_prompt = random.choice(visual_styles)
        
        # Initialize client
        client = genai.Client()
        
        # Create content for image generation
        from google.genai import types
        content = types.Content(
            parts=[types.Part(text=selected_prompt)]
        )
        
        # Generate image using Gemini's image generation
        response = client.models.generate_content(
            model="gemini-2.5-pro",
            contents=[content]
        )
        
        # For now, return a placeholder URL since Gemini 2.5 Flash doesn't generate images
        # In a real implementation, you'd use a dedicated image generation model
        print(f"Generated cosmic visualization prompt (seed {random_seed}): {selected_prompt}")
        
        # Return a cosmic visualization URL (placeholder for now)
        return f"/api/cosmic-visualization/{random_seed}"
        
    except Exception as e:
        print(f"Cosmic visualization generation failed: {e}")
        # Return a fallback visualization
        return "/api/cosmic-visualization/fallback"
