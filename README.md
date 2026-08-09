# AI-Powered Resume & Job Matcher

A full-stack portfolio project where candidates upload resumes, discover AI-ranked jobs, and apply; recruiters publish jobs and review candidates ordered by match score.

## Stack

- API: Node.js, Express, MongoDB/Mongoose
- Auth: bcrypt + JWT access/refresh token pair
- Files: Multer; `pdf-parse` for PDFs and `mammoth` for DOCX
- AI: Gemini, isolated in `backend/services/aiService.js`
- Client: React, Vite, Tailwind CSS, Axios

## Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, and optionally `GEMINI_API_KEY`.
2. `cd backend && npm install && npm run dev`
3. In another terminal: `cd frontend && npm install && npm run dev`
4. Open `http://localhost:5173`.

Without a Gemini key, resume parsing and matching use safe deterministic fallbacks so the rest of the app can be demonstrated. Add the key to use Gemini.

## Architecture

Controllers coordinate HTTP concerns, Mongoose models persist domain data, middleware handles cross-cutting concerns, and `aiService` is the only module that knows about Gemini. This makes the AI provider easy to replace without changing routes or controllers. Uploaded files are kept locally in `backend/uploads` for simplicity; cloud object storage is the natural production substitution.

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register candidate or recruiter |
| POST | `/api/auth/login` | Log in |
| POST | `/api/auth/refresh` | Exchange refresh token |
| GET | `/api/auth/me` | Current user |
| POST | `/api/resumes` | Upload and parse a candidate resume |
| GET | `/api/resumes/me` | Current candidate resume |
| GET/POST | `/api/jobs` | List jobs / create recruiter job |
| GET/PUT/DELETE | `/api/jobs/:id` | Read / manage a job |
| GET | `/api/jobs/matches` | Candidate jobs ranked by match score |
| POST | `/api/applications` | Apply to a job |
| GET | `/api/applications/my` | Candidate applications |
| GET | `/api/applications/job/:jobId` | Recruiter applicants, ranked |
| PATCH | `/api/applications/:id/status` | Update application status |

All endpoints other than register, login, and refresh require `Authorization: Bearer <accessToken>`.
