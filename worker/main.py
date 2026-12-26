from __future__ import annotations

import os
from datetime import datetime, timezone
from typing import Any, Dict, Optional

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException
from pydantic import BaseModel

from extractor import extract_pdf_questions

app = FastAPI(title="PrepUp PDF & AI Background Worker", version="1.0.0")


class JobRequest(BaseModel):
    jobId: str
    jobType: str
    payload: Dict[str, Any]


def _get_supabase_admin():
    url = os.getenv("NEXT_PUBLIC_SUPABASE_URL") or os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    if not url or not key:
        return None
    from supabase import create_client

    return create_client(url, key)


def _embed_text(text: str) -> Optional[list[float]]:
    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    if not api_key:
        return None
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    response = client.models.embed_content(
        model="gemini-embedding-001",
        contents=text,
        config=types.EmbedContentConfig(
            output_dimensionality=1536,
            task_type="RETRIEVAL_DOCUMENT",
        ),
    )
    return response.embeddings[0].values


def _process_job_async(req: JobRequest) -> None:
    sb = _get_supabase_admin()
    now = datetime.now(timezone.utc).isoformat()

    if sb:
        sb.table("background_jobs").update(
            {"status": "processing", "updated_at": now}
        ).eq("id", req.jobId).execute()

    try:
        storage_path = req.payload.get("storagePath")
        result: Dict[str, Any] = {"jobType": req.jobType}

        if sb and storage_path:
            pdf_bytes = sb.storage.from_("question-papers").download(storage_path)
            extracted = extract_pdf_questions(pdf_bytes)
            result = {
                "method": extracted.method,
                "questionsCount": len(extracted.questions),
                "preview": extracted.raw_text[:500],
            }

            paper_id = req.payload.get("paperId")
            if paper_id:
                sb.table("question_papers").update(
                    {
                        "processing_status": "Extracted",
                        "extracted_text": extracted.raw_text,
                    }
                ).eq("id", paper_id).execute()

        if req.jobType == "generate_embeddings" and req.payload.get("text"):
            vec = _embed_text(str(req.payload["text"]))
            result["embeddingDimensions"] = len(vec) if vec else 0

        if sb:
            sb.table("background_jobs").update(
                {
                    "status": "completed",
                    "result": result,
                    "updated_at": datetime.now(timezone.utc).isoformat(),
                }
            ).eq("id", req.jobId).execute()
    except Exception as exc:
        if sb:
            sb.table("background_jobs").update(
                {
                    "status": "failed",
                    "error_message": str(exc),
                    "updated_at": datetime.now(timezone.utc).isoformat(),
                }
            ).eq("id", req.jobId).execute()


@app.get("/health")
def health() -> Dict[str, Any]:
    return {"ok": True, "service": "prepup-python-worker"}


@app.post("/jobs/process", status_code=202)
def enqueue_job(
    req: JobRequest,
    background_tasks: BackgroundTasks,
    x_worker_secret: Optional[str] = Header(default=None),
) -> Dict[str, Any]:
    expected = os.getenv("PREPUP_WORKER_SECRET")
    if expected and x_worker_secret != expected:
        raise HTTPException(status_code=401, detail="Invalid worker secret")

    background_tasks.add_task(_process_job_async, req)
    return {"accepted": True, "jobId": req.jobId}
