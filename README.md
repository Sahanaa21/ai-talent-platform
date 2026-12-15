# AI Talent Intelligence Platform

A student employability analysis prototype combining resume parsing, GitHub profile analysis and role-readiness scoring. The project demonstrates communication between a React client, Node.js API and Python service.

## Features

- PDF resume parsing and GitHub profile analysis.
- Role-specific readiness, skill-gap and scoring utilities.
- JWT authentication and MongoDB persistence.
- React dashboard with Chart.js visualizations.

## Architecture

```text
React dashboard → Express API → MongoDB
                       ↓
                 FastAPI service → PDF parsing / GitHub API
```

| Directory | Responsibility |
| --- | --- |
| `frontend/` | Dashboard, charts and protected routes |
| `backend/` | Authentication, uploads, orchestration and scoring |
| `ai-engine/` | Python service: health, resume parsing and GitHub analysis |

## Local setup

Use isolated development credentials and synthetic resumes only.

1. Install Node.js, Python and MongoDB.
2. In `backend/`, copy `.env.example` to `.env`, configure a local database and generate a new JWT secret. Run `npm ci` and `npm start`.
3. In `ai-engine/`, create a Python virtual environment, install `fastapi uvicorn python-multipart pdfplumber requests`, then run `uvicorn main:app --reload --port 8000`.
4. In `frontend/`, run `npm ci` and `npm start`.

The Node service currently expects the Python API at `http://127.0.0.1:8000`. The Python service exposes `GET /health`, `POST /parse-resume` and `GET /github/{username}`.

## Limitations and security

Scores are prototype indicators, not validated hiring assessments. Do not use them to make consequential employment decisions. GitHub API limits and PDF extraction quality can affect results. End-to-end execution and scoring validity have not been independently verified. Never commit secrets or real candidate resumes. Previously committed credentials require rotation; removal from the current branch does not erase Git history.

## Future work

Reproducible Python dependencies, automated integration tests, configurable service URLs and validated scoring methodology.
