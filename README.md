# Sipher — Classic Cipher Monorepo

Sipher is a web application for classical cipher encryption and decryption. This project has been modernized from a Flask monolith into a monorepo with a standalone FastAPI REST API and a React/Vite frontend.

## Structure

- `api/`: Python FastAPI REST API.
- `ui/`: React + Vite + TypeScript frontend.

## Getting Started

### Prerequisites

- Docker and Docker Compose

### Running the whole stack

From the root directory:

```bash
docker-compose up
```

- API: http://localhost:5000
- API Docs: http://localhost:5000/docs
- Frontend: http://localhost:5173

## Independent Development

### API

```bash
cd api
pip install -r requirements.txt -r requirements-dev.txt
uvicorn app.main:app --reload --port 5000
```

Run tests:
```bash
pytest
```

### UI

```bash
cd ui
npm install
npm run dev
```

Run tests:
```bash
npm test
```

## Environment Variables

### API
- `APP_ENV`: `development` or `production`
- `CORS_ORIGINS`: List of allowed origins (e.g., `["http://localhost:5173"]`)

### UI
- `VITE_API_URL`: URL of the API (defaults to `http://localhost:5000`)
