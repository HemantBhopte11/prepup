# PrepUp Background Worker Service

Standalone FastAPI service for non-blocking PDF text extraction (**PyMuPDF**), scanned-PDF OCR (**PaddleOCR** fallback), and Gemini embedding indexing (`gemini-embedding-001`).

## Setup & Run

```bash
cd worker
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001 --reload
```

Set `PREPUP_WORKER_URL=http://127.0.0.1:8001` and `PREPUP_WORKER_SECRET` in the Next.js `.env.local` file so `/api/papers` and `/api/jobs` dispatch extraction jobs automatically.
