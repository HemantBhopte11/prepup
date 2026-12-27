const ALLOWED_JOB_TYPES = new Set([
  "pdf_extract",
  "ocr_fallback",
  "semantic_group",
  "generate_embeddings",
  "generate_answer",
]);

export function sanitizeSearchQuery(raw: unknown, maxLength = 200): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLength);
}

export function isAllowedJobType(value: unknown): boolean {
  return typeof value === "string" && ALLOWED_JOB_TYPES.has(value);
}
