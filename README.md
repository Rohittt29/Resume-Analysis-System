# Resume Analysis System

Enterprise-grade Resume Analysis System using React (Vite) + FastAPI + NLP (spaCy).

## Features
- **Upload**: Support for PDF and DOCX.
- **Analysis**: Skill extraction, Experience estimation, ATS Scoring.
- **Dashboard**: Visual breakdown of skills, score validation, and insights.
- **Premium UI**: Glassmorphism, animations, and responsive design.

## Prerequisites
- Python 3.8+
- Node.js 16+

## Setup & Run

### 1. Backend
Install dependencies and download the NLP model:
```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

Run the server:
```bash
# From the root directory (Important: Do not run from inside /backend)
python -m uvicorn backend.main:app --reload --port 8000
```
API will be available at `http://localhost:8000`.

### 2. Frontend
Install dependencies and run:
```bash
cd frontend
npm install
npm run dev
```
App will be available at `http://localhost:5173`.

## Architecture
- **Backend**: FastAPI, spaCy (NLP), pdfminer.six, python-docx.
- **Frontend**: React, TailwindCSS, Framer Motion, Recharts.
