# apps/backend/app/services/gemini_curator.py
from google import genai
from google.genai import types
import random
from typing import Dict, List, Any

def curate_from_analysis(analysis: Dict, prefs: Dict) -> Dict[str, Any]:
    """Generate music recommendations based on analysis and preferences"""
    try:
        # Extract analysis data
        mood_list = analysis.get('mood', ['mysterious'])
        colors_list = analysis.get('colors', ['blue', 'purple'])
        objects_list = analysis.get('objects', ['stars'])
        description = analysis.get('description', 'A cosmic scene')
        
        # Extract preferences
        length_minutes = prefs.get('length_minutes', 30)
        platform = prefs.get('platform', 'spotify')
        seed = prefs.get('seed', 42)
        
        # Set random seed for reproducible results
        random.seed(seed)
        
        # Create curation prompt
        prompt = f"""You are a cosmic music curator. Based on this astronomical image analysis, create a personalized music guide.

Image Analysis:
- Mood: {mood_list}
- Colors: {colors_list}
- Objects: {objects_list}
- Description: {description}

Preferences:
- Duration: {length_minutes} minutes
- Platform: {platform}
- Seed: {seed}

Create a JSON response with:
1. A poetic caption describing the cosmic music journey
2. 3-4 curated music mixes with:
   - Title (cosmic-themed)
   - Vibe (2-3 mood words)
   - Tempo range (min-max BPM)
   - Era (decades/styles)
   - Instruments (3-4 key instruments)
   - Search queries (2-3 specific queries for {platform})
3. Global search queries (3-4 general queries)
4. Metadata (seed, platform, etc.)

Format as valid JSON with keys: caption, mixes, global_queries, metadata"""

        # Initialize client
        client = genai.Client()
        
        # Create content
        content = types.Content(
            parts=[types.Part(text=prompt)]
        )
        
        # Generate content using Gemini 2.5 Pro
        response = client.models.generate_content(
            model="gemini-2.5-pro",
            contents=[content]
        )
        
        # Parse JSON response
        import json
        try:
            data = json.loads(response.text.strip())
        except json.JSONDecodeError:
            # Fallback data
            data = {
                "caption": f"In the cosmic silence of {description.lower()}, music finds its voice through {', '.join(mood_list)} melodies.",
                "mixes": [
                    {
                        "title": "Cosmic Ambience",
                        "vibe": mood_list[:2],
                        "tempo_bpm": [60, 80],
                        "era": ["2020s", "Ambient"],
                        "instruments": ["Synthesizer", "Strings", "Piano"],
                        "queries": [f"{' '.join(mood_list)} ambient music", f"cosmic {colors_list[0]} soundscape"]
                    }
                ],
                "global_queries": [f"{' '.join(mood_list)} music", f"cosmic {colors_list[0]} playlist"],
                "metadata": {"seed": seed, "platform": platform}
            }
        
        return data
        
    except Exception as e:
        print(f"Curator generation failed: {e}")
        # Return fallback data
        return {
            "caption": f"In the cosmic silence of {analysis.get('description', 'space')}, music finds its voice.",
            "mixes": [
                {
                    "title": "Cosmic Ambience",
                    "vibe": ["mysterious", "ethereal"],
                    "tempo_bpm": [60, 80],
                    "era": ["2020s", "Ambient"],
                    "instruments": ["Synthesizer", "Strings", "Piano"],
                    "queries": ["cosmic ambient music", "space soundscape"]
                }
            ],
            "global_queries": ["cosmic music", "space playlist"],
            "metadata": {"seed": prefs.get('seed', 42), "platform": prefs.get('platform', 'spotify')}
        }