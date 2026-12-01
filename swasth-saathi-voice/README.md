# Swasth Saathi Voice

**Tagline:** *Your Health, Your Voice, Your Companion.*

Swasth Saathi Voice is an AI-powered, multilingual, voice-first health companion designed for Indian users. It helps people describe symptoms naturally via voice or text, understand possible explanations with ICD-10 reference terminology, receive conservative GREEN / AMBER / RED triage guidance, maintain an encrypted Personal Health Notebook, track progress, and discover doctors and diagnostic centres.

> **Medical Safety Disclaimer:** This AI companion provides informational guidance and does not replace a qualified healthcare professional. The prototype uses a transparent rule-based demo triage engine and ICD-10 reference labels—it does **not** claim to use a certified medical knowledge graph.

---

## Architecture

- **`/frontend`**: React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Recharts + jsPDF + PWA (`manifest.json`, `sw.js`).
- **`/backend`**: Node.js + Express REST API + JSON-based demo database (`db.json`) behind a repository abstraction (`storageService.js`) ready for MongoDB or PostgreSQL.
- **`/mobile/android`**: Kotlin + Jetpack Compose starter architecture scaffold.
- **`/mobile/ios`**: Swift + SwiftUI starter architecture scaffold.

---

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `backend/.env` if you want to customize ports or add optional API keys:
```bash
cp .env.example backend/.env
```
All external integrations (Gemini API, Google Speech-to-Text, VOSK, Practo, Tata 1mg, Google Maps, WhatsApp Business, SMS) work in **transparent demo mode** without keys and never pretend to be connected when credentials are absent.

### 2. Start the Backend API
```bash
cd backend
npm install
npm run dev
```
The Express API runs on `http://localhost:4000`.

### 3. Start the Frontend Web App
```bash
cd frontend
npm install
npm run dev
```
The Vite dev server runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:4000`.

---

## Key Features

- **7 Indian Languages**: English, Hindi, Bengali, Tamil, Marathi, Telugu, Gujarati.
- **Voice-First UX**: Browser Web Speech API (`SpeechRecognition` + `speechSynthesis`) with animated waveforms, stop/replay controls, and instant text fallback.
- **Conservative Triage Engine**:
  - **GREEN**: Self-care guidance (hydration, rest, Indian diet suggestions).
  - **AMBER**: Physician consultation recommended + clinician-reviewed OTC & contraindication warnings.
  - **RED**: Immediate emergency escalation with Indian helplines (`112`, `108`, `104`).
- **Personal Health Notebook**: Search, filter, edit, delete, encrypted local storage, and explicit-consent PDF export (`Export PDF` / `Share PDF with Physician`).
- **Offline-Ready PWA**: Caches the app shell, basic symptom collection, conservative local triage rules, and saved records.
