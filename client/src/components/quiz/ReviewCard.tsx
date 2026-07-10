import { FiCheckCircle, FiXCircle, FiMinusCircle } from "react-icons/fi";
import type { AdminQuestion, AttemptAnswer } from "../../types";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

const LETTERS = ["A", "B", "C", "D"];

interface ReviewCardProps {
  question: AdminQuestion;
  answer: AttemptAnswer;
  index: number;
}

export function ReviewCard({ question, answer, index }: ReviewCardProps) {
  const status = answer.selectedAnswer == null ? "unattempted" : answer.isCorrect ? "correct" : "wrong";

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Question {index + 1}</span>
        {status === "correct" && (
          <Badge tone="emerald">
            <FiCheckCircle className="mr-1 inline" /> Correct
          </Badge>
        )}
        {status === "wrong" && (
          <Badge tone="rose">
            <FiXCircle className="mr-1 inline" /> Wrong
          </Badge>
        )}
        {status === "unattempted" && (
          <Badge tone="slate">
            <FiMinusCircle className="mr-1 inline" /> Unattempted
          </Badge>
        )}
      </div>

      <p className="font-display mb-4 font-semibold text-slate-900 dark:text-slate-100">{question.questionText}</p>

      <div className="grid gap-2">
        {question.choices.map((choice, i) => {
          const choiceNumber = i + 1;
          const isCorrectChoice = question.correctAnswer === choiceNumber;
          const isSelected = answer.selectedAnswer === choiceNumber;

          return (
            <div
              key={i}
              className={cn(
                "flex items-center gap-3 rounded-lg border px-3 py-2 text-sm",
                isCorrectChoice && "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950",
                isSelected && !isCorrectChoice && "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950",
                !isCorrectChoice &&
                  !isSelected &&
                  "border-slate-100 text-slate-500 dark:border-slate-800 dark:text-slate-400"
              )}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-slate-600 dark:border-slate-600 dark:text-slate-300">
                {LETTERS[i]}
              </span>
              <span className="flex-1">{choice}</span>
              {isSelected && (
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Your answer</span>
              )}
            </div>
          );
        })}
      </div>

      {question.explanation && (
        <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-400">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Explanation: </span>
          {question.explanation}
        </p>
      )}
    </Card>
  );
}
