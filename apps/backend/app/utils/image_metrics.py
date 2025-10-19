from PIL import Image, ImageFilter
import io
import numpy as np
from typing import Dict

def compute_metrics(img_bytes: bytes) -> Dict[str, float]:
    """Compute brightness and complexity metrics from image bytes"""
    try:
        # Open image and convert to grayscale
        img = Image.open(io.BytesIO(img_bytes)).convert("L")
        arr = np.array(img) / 255.0
        
        # Calculate brightness (average luminance)
        brightness = float(arr.mean())
        
        # Calculate complexity (edge density)
        edges = img.filter(ImageFilter.FIND_EDGES)
        edge_arr = np.array(edges) / 255.0
        complexity = float((edge_arr > 0.2).mean())
        
        return {
            "brightness_avg": brightness,
            "complexity": complexity
        }
        
    except Exception as e:
        print(f"Image metrics calculation failed: {e}")
        # Return safe defaults
        return {
            "brightness_avg": 0.5,
            "complexity": 0.5
        }
