#!/bin/bash

# CelestiSynth Deployment Script for HackTX 2025
# Deploys to celestisynth.tech domain

echo "🚀 Deploying CelestiSynth to celestisynth.tech..."

# Build frontend
echo "📦 Building frontend..."
cd apps/frontend
npm run build
cd ../..

# Create deployment directory
echo "📁 Creating deployment structure..."
mkdir -p deploy
cp -r apps/frontend/dist/* deploy/
cp -r apps/backend deploy/

# Create production requirements
echo "📋 Creating production requirements..."
cat > deploy/requirements.txt << EOF
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydub==0.25.1
numpy==1.24.3
pillow==10.0.1
google-genai==1.0.0
python-multipart==0.0.6
python-dotenv==1.0.0
EOF

# Create production Dockerfile
echo "🐳 Creating production Dockerfile..."
cat > deploy/Dockerfile << EOF
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    ffmpeg \\
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Create tracks directory
RUN mkdir -p tracks

# Expose port
EXPOSE 8080

# Start application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8080"]
EOF

# Create docker-compose for production
echo "🐙 Creating docker-compose.yml..."
cat > deploy/docker-compose.yml << EOF
version: '3.8'

services:
  celestisynth:
    build: .
    ports:
      - "8080:8080"
    environment:
      - GEMINI_API_KEY=\${GEMINI_API_KEY}
    volumes:
      - ./tracks:/app/tracks
    restart: unless-stopped
EOF

# Create nginx config for domain
echo "🌐 Creating nginx configuration..."
cat > deploy/nginx.conf << EOF
server {
    listen 80;
    server_name celestisynth.tech www.celestisynth.tech;
    
    location / {
        root /var/www/html;
        try_files \$uri \$uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:8080;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
    
    location /tracks {
        proxy_pass http://localhost:8080;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
}
EOF

echo "✅ Deployment files created in ./deploy/"
echo "🌐 Ready to deploy to celestisynth.tech!"
echo ""
echo "Next steps:"
echo "1. Upload ./deploy/ to your server"
echo "2. Set GEMINI_API_KEY environment variable"
echo "3. Run: docker-compose up -d"
echo "4. Configure nginx with provided config"
echo ""
echo "🏆 CelestiSynth is ready for HackTX 2025 judging!"
