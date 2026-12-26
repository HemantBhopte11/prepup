from __future__ import annotations

import re
from dataclasses import dataclass
from typing import List

import fitz  # PyMuPDF


@dataclass
class ExtractionResult:
    method: str  # "pymupdf" or "paddleocr"
    raw_text: str
    questions: List[dict]


def _run_paddleocr_on_pdf(doc: fitz.Document) -> str:
    """Lazy-load PaddleOCR only when a PDF has scanned/image-only pages."""
    from paddleocr import PaddleOCR  # type: ignore

    ocr = PaddleOCR(use_angle_cls=True, lang="en", show_log=False)
    pages_text: list[str] = []

    for page in doc:
        pix = page.get_pixmap(dpi=200)
        img_bytes = pix.tobytes("png")
        result = ocr.ocr(img_bytes, cls=True)
        lines: list[str] = []
        for block in result or []:
            for line in block or []:
                if len(line) >= 2 and isinstance(line[1], (list, tuple)):
                    lines.append(str(line[1][0]))
        pages_text.append("\n".join(lines))

    return "\n\n".join(pages_text)


def parse_questions_from_text(raw_text: str) -> List[dict]:
    """Parse numbered exam questions (e.g. Q1 (a), Q.2) into structured drafts."""
    pattern = re.compile(
        r"(?:^|\n)\s*(Q\.?\s*\d+(?:\s*\([a-zA-Z0-9]+\))?)\s*[:.\-]?\s*(.+?)(?=\n\s*Q\.?\s*\d+|\Z)",
        re.DOTALL | re.IGNORECASE,
    )
    matches = pattern.findall(raw_text)
    parsed: list[dict] = []

    for idx, (label, body) in enumerate(matches, start=1):
        clean_body = re.sub(r"\s+", " ", body).strip()
        marks_match = re.search(r"\[(\d+)\s*(?:M|Marks?)\]", clean_body, re.IGNORECASE)
        marks = int(marks_match.group(1)) if marks_match else 7
        parsed.append(
            {
                "questionNumber": label.strip() or f"Q{idx}",
                "rawWording": clean_body,
                "marks": marks,
            }
        )

    if not parsed and raw_text.strip():
        for idx, line in enumerate(
            [ln.strip() for ln in raw_text.splitlines() if len(ln.strip()) > 15][:12],
            start=1,
        ):
            parsed.append(
                {
                    "questionNumber": f"Q{idx}",
                    "rawWording": line,
                    "marks": 7,
                }
            )

    return parsed


def extract_pdf_questions(pdf_bytes: bytes) -> ExtractionResult:
    """Extract text via PyMuPDF first, falling back to PaddleOCR for scanned PDFs."""
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    try:
        pymupdf_text = "\n\n".join(page.get_text("text") for page in doc).strip()
        if len(pymupdf_text) >= 80:
            return ExtractionResult(
                method="pymupdf",
                raw_text=pymupdf_text,
                questions=parse_questions_from_text(pymupdf_text),
            )

        ocr_text = _run_paddleocr_on_pdf(doc).strip()
        return ExtractionResult(
            method="paddleocr",
            raw_text=ocr_text,
            questions=parse_questions_from_text(ocr_text),
        )
    finally:
        doc.close()
