from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

from .routes import router

# Load environment variables
load_dotenv()

app = FastAPI(
    title="CelestiSynth API",
    description="Transform starlight into sound",
    version="1.0.0"
)

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],  # Vite default ports
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(router, prefix="/api")

# Serve static audio files with CORS headers
from fastapi.responses import FileResponse
from fastapi import Request
from fastapi.responses import Response

tracks_dir = os.path.join(os.path.dirname(__file__), "..", "tracks")
os.makedirs(tracks_dir, exist_ok=True)

# Create visualizations directory
visualizations_dir = os.path.join(os.path.dirname(__file__), "visualizations")
os.makedirs(visualizations_dir, exist_ok=True)

@app.get("/tracks/{filename}")
@app.head("/tracks/{filename}")
async def serve_track(filename: str, request: Request):
    file_path = os.path.join(tracks_dir, filename)
    if os.path.exists(file_path):
        with open(file_path, "rb") as f:
            content = f.read()
        
        headers = {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
            "Access-Control-Allow-Headers": "*",
            "Access-Control-Expose-Headers": "*",
            "Content-Length": str(len(content)),
            "Content-Type": "audio/mpeg",
        }
        
        if request.method == "HEAD":
            return Response(headers=headers)
        else:
            return Response(
                content=content,
                media_type="audio/mpeg",
                headers=headers
            )
    else:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Track not found")

@app.options("/tracks/{filename}")
async def options_track(filename: str):
    return Response(
        headers={
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
            "Access-Control-Allow-Headers": "*",
        }
    )

# Serve visualization images with CORS headers
@app.get("/visualizations/{filename}")
@app.head("/visualizations/{filename}")
async def serve_visualization(filename: str, request: Request):
    file_path = os.path.join(visualizations_dir, filename)
    if os.path.exists(file_path):
        with open(file_path, "rb") as f:
            content = f.read()
        
        headers = {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
            "Access-Control-Allow-Headers": "*",
            "Access-Control-Expose-Headers": "*",
            "Content-Length": str(len(content)),
            "Content-Type": "image/png",
        }
        
        if request.method == "HEAD":
            return Response(headers=headers)
        else:
            return Response(
                content=content,
                media_type="image/png",
                headers=headers
            )
    else:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Visualization not found")

@app.options("/visualizations/{filename}")
async def options_visualization(filename: str):
    return Response(
        headers={
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
            "Access-Control-Allow-Headers": "*",
        }
    )

@app.get("/")
async def root():
    return {"message": "CelestiSynth API - Transform starlight into sound"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)
