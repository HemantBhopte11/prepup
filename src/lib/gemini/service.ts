import { GoogleGenAI } from "@google/genai";

export const GEMINI_TEXT_MODEL = "gemini-helium";
export const GEMINI_EMBEDDING_MODEL = "gemini-embedding-001";
export const EMBEDDING_DIMENSIONS = 1536;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey =
    process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

export interface GeneratedAnswerPayload {
  provider: "gemini" | "fallback";
  model: string;
  summary: string;
  body: string;
  keyTakeaways: string[];
}

/**
 * Generates an exam-ready university answer using @google/genai (gemini-helium)
 * via the Interactions API, falling back gracefully when GEMINI_API_KEY is unset.
 */
export async function generateExamReadyAnswer(input: {
  subjectCode: string;
  subjectName: string;
  question: string;
  marks: number;
}): Promise<GeneratedAnswerPayload> {
  const client = getGeminiClient();

  if (!client) {
    return {
      provider: "fallback",
      model: "deterministic-template",
      summary: `Structured ${input.marks}-mark exam-ready outline for ${input.subjectCode} (${input.subjectName}): defines core concepts, algorithmic steps, and exam scoring takeaways.`,
      body: [
        `1. Definition & Core Principle`,
        `Define the central concept asked in "${input.question}" clearly with standard university notation.`,
        ``,
        `2. Step-by-Step Working / Derivation`,
        `- Break the solution into logical numbered stages or cases.`,
        `- Include worked numerical/example values where applicable.`,
        ``,
        `3. Complexity / Comparison & Edge Cases`,
        `- State time & space complexity or structural advantages for full ${input.marks}-mark credit.`,
      ].join("\n"),
      keyTakeaways: [
        "Open with a precise formal definition.",
        "Support steps with a clean labeled diagram or worked trace.",
        "Summarize complexity/tradeoffs at the end.",
      ],
    };
  }

  const prompt = [
    `You are an academic exam-prep author for Indian engineering university exams (${input.subjectCode}: ${input.subjectName}).`,
    `Write a crisp, high-scoring ${input.marks}-mark exam-ready answer for:`,
    `"${input.question}"`,
    `Respond in valid JSON with keys:`,
    `- "summary": 1-2 sentence executive overview`,
    `- "body": clear numbered sections with worked example and complexity/key points`,
    `- "keyTakeaways": array of 3 concise scoring tips`,
  ].join("\n");

  const interaction = await client.interactions.create({
    model: GEMINI_TEXT_MODEL,
    input: prompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
    },
  });

  const rawText = interaction.output_text ?? "";
  try {
    const parsed = JSON.parse(rawText) as {
      summary?: string;
      body?: string;
      keyTakeaways?: string[];
    };
    return {
      provider: "gemini",
      model: GEMINI_TEXT_MODEL,
      summary: parsed.summary || rawText.slice(0, 200),
      body: parsed.body || rawText,
      keyTakeaways: Array.isArray(parsed.keyTakeaways)
        ? parsed.keyTakeaways
        : [],
    };
  } catch {
    return {
      provider: "gemini",
      model: GEMINI_TEXT_MODEL,
      summary: rawText.split("\n")[0] || "Generated exam-ready answer.",
      body: rawText,
      keyTakeaways: ["Review generated steps and attach relevant diagram."],
    };
  }
}

/**
 * Computes a 1,536-dim embedding for pgvector cosine search via gemini-embedding-001.
 */
export async function createQuestionEmbedding(
  text: string,
  taskType: "RETRIEVAL_QUERY" | "RETRIEVAL_DOCUMENT" = "RETRIEVAL_QUERY"
): Promise<number[] | null> {
  const client = getGeminiClient();
  if (!client) return null;

  const response = await client.models.embedContent({
    model: GEMINI_EMBEDDING_MODEL,
    contents: text,
    config: {
      outputDimensionality: EMBEDDING_DIMENSIONS,
      taskType,
    },
  });

  return response.embeddings?.[0]?.values ?? null;
}
