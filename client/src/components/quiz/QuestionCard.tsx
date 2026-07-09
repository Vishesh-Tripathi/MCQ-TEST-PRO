import { motion } from "framer-motion";
import { FiCheck, FiX } from "react-icons/fi";
import type { QuizQuestion } from "../../types";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

const LETTERS = ["A", "B", "C", "D"];

export interface RevealState {
  correctAnswer: number;
  isCorrect: boolean;
  explanation?: string;
}

interface QuestionCardProps {
  question: QuizQuestion;
  index: number;
  total: number;
  selectedAnswer: number | null;
  onSelect: (choiceNumber: number) => void;
  reveal?: RevealState | null;
  disabled?: boolean;
}

export function QuestionCard({ question, index, total, selectedAnswer, onSelect, reveal, disabled }: QuestionCardProps) {
  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-4 flex items-center justify-between">
        <Badge tone="violet">
          Question {index + 1} of {total}
        </Badge>
        {question.topic && <Badge tone="slate">{question.topic}</Badge>}
      </div>

      <h2 className="font-display mb-6 text-lg font-semibold leading-relaxed text-slate-900 sm:text-xl">
        {question.questionText}
      </h2>

      <div className="grid gap-3">
        {question.choices.map((choice, i) => {
          const choiceNumber = i + 1;
          const isSelected = selectedAnswer === choiceNumber;
          const isCorrectChoice = reveal && reveal.correctAnswer === choiceNumber;
          const isWrongSelected = reveal && isSelected && !reveal.isCorrect && !isCorrectChoice;

          return (
            <motion.button
              key={i}
              type="button"
              whileTap={{ scale: disabled ? 1 : 0.98 }}
              disabled={disabled}
              onClick={() => onSelect(choiceNumber)}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors sm:text-base",
                "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/50",
                isSelected && !reveal && "border-violet-500 bg-violet-50 ring-2 ring-violet-100",
                isCorrectChoice && "border-emerald-500 bg-emerald-50",
                isWrongSelected && "border-rose-500 bg-rose-50",
                disabled && "cursor-not-allowed opacity-90"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                  isCorrectChoice
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : isWrongSelected
                      ? "border-rose-500 bg-rose-500 text-white"
                      : isSelected
                        ? "border-violet-500 bg-violet-500 text-white"
                        : "border-slate-300 text-slate-500"
                )}
              >
                {LETTERS[i]}
              </span>
              <span className="flex-1">{choice}</span>
              {isCorrectChoice && <FiCheck className="text-emerald-600" />}
              {isWrongSelected && <FiX className="text-rose-600" />}
            </motion.button>
          );
        })}
      </div>

      {reveal && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "mt-5 rounded-xl border px-4 py-3 text-sm",
            reveal.isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800"
          )}
        >
          <p className="font-semibold">{reveal.isCorrect ? "Correct!" : "Not quite right."}</p>
          {reveal.explanation && <p className="mt-1 text-slate-600">{reveal.explanation}</p>}
        </motion.div>
      )}
    </Card>
  );
}
