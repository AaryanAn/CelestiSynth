.PHONY: help install-backend install-frontend dev-backend dev-frontend dev install clean

help: ## Show this help message
	@echo "CelestiSynth - Transform starlight into sound"
	@echo ""
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: install-backend install-frontend ## Install all dependencies

install-backend: ## Install backend dependencies
	cd apps/backend && python -m venv .venv
	cd apps/backend && .venv/bin/pip install -r requirements.txt
	@echo "Backend dependencies installed. Don't forget to set GEMINI_API_KEY!"

install-frontend: ## Install frontend dependencies
	cd apps/frontend && npm install

dev-backend: ## Start backend development server
	cd apps/backend && .venv/bin/uvicorn app.main:app --reload --port 8080

dev-frontend: ## Start frontend development server
	cd apps/frontend && npm run dev

dev: ## Start both backend and frontend (requires two terminals)
	@echo "Starting CelestiSynth development servers..."
	@echo "Backend: http://localhost:8080"
	@echo "Frontend: http://localhost:5173"
	@echo ""
	@echo "Run 'make dev-backend' in one terminal and 'make dev-frontend' in another"

clean: ## Clean up generated files
	rm -rf apps/backend/tracks/*.mp3
	rm -rf apps/frontend/dist
	rm -rf apps/frontend/node_modules
	rm -rf apps/backend/.venv

setup: install ## Complete setup (install dependencies)
	@echo ""
	@echo "🎉 Setup complete!"
	@echo ""
	@echo "Next steps:"
	@echo "1. Set your Gemini API key: export GEMINI_API_KEY=your_key_here"
	@echo "2. Start development: make dev"
	@echo "3. Visit http://localhost:5173"
