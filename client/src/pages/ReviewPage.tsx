import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { fetchAttempt } from "../api/quiz";
import type { AdminQuestion, QuizAttempt } from "../types";
import { ReviewCard } from "../components/quiz/ReviewCard";
import { Spinner } from "../components/ui/Spinner";
import { Button } from "../components/ui/Button";

export default function ReviewPage() {
  const { id } = useParams<{ id: string }>();
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchAttempt(id)
      .then((data) => {
        setAttempt(data.attempt);
        setQuestions(data.questions);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8 text-violet-600" />
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-500 dark:text-slate-400">
        Attempt not found.
      </div>
    );
  }

  const questionMap = new Map(questions.map((q) => [q._id, q]));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        to={`/results/${attempt._id}`}
        className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-400"
      >
        <FiArrowLeft /> Back to result
      </Link>
      <h1 className="font-display mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">Review Answers</h1>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {attempt.correctCount} correct &middot; {attempt.wrongCount} wrong &middot; {attempt.unattemptedCount} unattempted
      </p>

      <div className="mt-8 space-y-5">
        {attempt.answers.map((answer, i) => {
          const question = questionMap.get(answer.questionId);
          if (!question) return null;
          return <ReviewCard key={answer.questionId} question={question} answer={answer} index={i} />;
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Link to="/dashboard">
          <Button>Back to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
