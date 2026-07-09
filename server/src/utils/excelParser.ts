import * as XLSX from "xlsx";

export interface ParsedQuestionRow {
  topic: string;
  difficultyLevel: string;
  questionText: string;
  choices: [string, string, string, string];
  correctAnswer: 1 | 2 | 3 | 4;
  explanation?: string;
}

export interface ParseError {
  row: number;
  message: string;
}

export interface ParseResult {
  valid: ParsedQuestionRow[];
  errors: ParseError[];
}

const MAX_ROWS = 2000;

/**
 * Expects the real sample sheet's headers (case/space insensitive):
 * Topic | Difficulty Level | Question Text | Answer Choice 1..4 | Correct Answer | Explanation (optional)
 * "S.No" is ignored. Correct Answer accepts values like "Choice 2", "2", or "B".
 */
export function parseExcelBuffer(buffer: Buffer): ParseResult {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    return { valid: [], errors: [{ row: 0, message: "Workbook has no sheets" }] };
  }

  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });

  if (rows.length > MAX_ROWS) {
    return { valid: [], errors: [{ row: 0, message: `Sheet has ${rows.length} rows, exceeding the ${MAX_ROWS} row limit` }] };
  }

  const valid: ParsedQuestionRow[] = [];
  const errors: ParseError[] = [];

  rows.forEach((rawRow, idx) => {
    const rowNum = idx + 2; // header occupies row 1
    const row = normalizeRowKeys(rawRow);

    const questionText = String(row["question text"] ?? "").trim();
    const choices = [
      String(row["answer choice 1"] ?? "").trim(),
      String(row["answer choice 2"] ?? "").trim(),
      String(row["answer choice 3"] ?? "").trim(),
      String(row["answer choice 4"] ?? "").trim(),
    ] as [string, string, string, string];
    const correctRaw = String(row["correct answer"] ?? "").trim();
    const topic = String(row["topic"] ?? "").trim();
    const difficultyLevel = String(row["difficulty level"] ?? "").trim() || "Medium";
    const explanation = String(row["explanation"] ?? "").trim();

    if (!questionText) {
      errors.push({ row: rowNum, message: "Missing question text" });
      return;
    }
    if (choices.some((c) => !c)) {
      errors.push({ row: rowNum, message: "Missing one or more answer choices" });
      return;
    }

    const correctAnswer = resolveCorrectAnswer(correctRaw);
    if (!correctAnswer) {
      errors.push({ row: rowNum, message: `Could not resolve correct answer "${correctRaw}"` });
      return;
    }

    valid.push({ topic, difficultyLevel, questionText, choices, correctAnswer, explanation: explanation || undefined });
  });

  return { valid, errors };
}

function normalizeRowKeys(row: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(row)) {
    out[key.trim().toLowerCase()] = value;
  }
  return out;
}

function resolveCorrectAnswer(raw: string): 1 | 2 | 3 | 4 | null {
  const digitMatch = raw.match(/[1-4]/);
  if (digitMatch) return Number(digitMatch[0]) as 1 | 2 | 3 | 4;

  const letterMatch = raw.toUpperCase().match(/[A-D]/);
  if (letterMatch) return (letterMatch[0].charCodeAt(0) - 64) as 1 | 2 | 3 | 4;

  return null;
}
