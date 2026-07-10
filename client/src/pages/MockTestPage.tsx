import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiFlag, FiBookmark } from "react-icons/fi";
import { fetchQuizQuestions, type QuestionSelection } from "../api/questions";
import { submitQuizAttempt } from "../api/quiz";
import type { QuizQuestion } from "../types";
import { QuizHeader } from "../components/quiz/QuizHeader";
import { QuestionCard } from "../components/quiz/QuestionCard";
import { Timer } from "../components/ui/Timer";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";
import { cn } from "../utils/cn";

interface AnswerState {
  selectedAnswer: number | null;
  markedForReview: boolean;
}

const DEFAULT_SELECTION: QuestionSelection = { mode: "random", count: 10 };

export default function MockTestPage() {
  const { groupId } = useParams<{ groupId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { selection?: QuestionSelection; timeLimitMinutes?: number } | null;
  const selection = state?.selection ?? DEFAULT_SELECTION;
  const timeLimitMinutes = state?.timeLimitMinutes ?? 15;

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [submitting, setSubmitting] = useState(false);
  const startTime = useRef(Date.now());
  const submittedRef = useRef(false);

  useEffect(() => {
    if (!groupId) return;
    let cancelled = false;
    fetchQuizQuestions(groupId, selection)
      .then((qs) => {
        if (cancelled) return;
        setQuestions(qs);
        setAnswers(Object.fromEntries(qs.map((q) => [q._id, { selectedAnswer: null, markedForReview: false }])));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId]);

  const handleSubmit = useCallback(
    async (auto = false) => {
      if (!groupId || submittedRef.current) return;
      if (!auto && !window.confirm("Submit the mock test now? You won't be able to change your answers after this.")) {
        return;
      }
      submittedRef.current = true;
      setSubmitting(true);
      try {
        const timeTaken = Math.round((Date.now() - startTime.current) / 1000);
        const attempt = await submitQuizAttempt({
          groupId,
          mode: "mock",
          timeTaken,
          answers: questions.map((q) => ({
            questionId: q._id,
            selectedAnswer: answers[q._id]?.selectedAnswer ?? null,
            markedForReview: answers[q._id]?.markedForReview ?? false,
          })),
        });
        navigate(`/results/${attempt._id}`, { replace: true });
      } finally {
        setSubmitting(false);
      }
    },
    [groupId, questions, answers, navigate]
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8 text-violet-600" />
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-slate-500 dark:text-slate-400">
        <p>No questions available for this quiz group.</p>
        <Button onClick={() => navigate("/groups")}>Back to groups</Button>
      </div>
    );
  }

  const current = questions[index];
  const currentAnswer = answers[current._id];
  const answeredCount = Object.values(answers).filter((a) => a.selectedAnswer != null).length;
  const reviewCount = Object.values(answers).filter((a) => a.markedForReview).length;

  function selectAnswer(choiceNumber: number) {
    setAnswers((prev) => ({
      ...prev,
      [current._id]: { ...prev[current._id], selectedAnswer: choiceNumber },
    }));
  }

  function toggleReview() {
    setAnswers((prev) => ({
      ...prev,
      [current._id]: { ...prev[current._id], markedForReview: !prev[current._id].markedForReview },
    }));
  }

  function handleExit() {
    if (window.confirm("Leave this mock test? Your progress will be lost and it will not be scored.")) {
      navigate(`/groups/${groupId}`);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <QuizHeader
        title="Mock Test"
        progress={((index + 1) / questions.length) * 100}
        onExit={handleExit}
        right={<Timer totalSeconds={timeLimitMinutes * 60} onExpire={() => handleSubmit(true)} />}
      />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_240px]">
        <div>
          <QuestionCard
            question={current}
            index={index}
            total={questions.length}
            selectedAnswer={currentAnswer.selectedAnswer}
            onSelect={selectAnswer}
          />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" icon={<FiArrowLeft />} onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
              Previous
            </Button>
            <Button
              variant={currentAnswer.markedForReview ? "primary" : "outline"}
              icon={<FiBookmark />}
              onClick={toggleReview}
            >
              {currentAnswer.markedForReview ? "Unmark Review" : "Mark for Review"}
            </Button>
            {index === questions.length - 1 ? (
              <Button icon={<FiFlag />} onClick={() => handleSubmit(false)} loading={submitting}>
                Submit Test
              </Button>
            ) : (
              <Button icon={<FiArrowRight />} onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}>
                Next
              </Button>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-24 lg:h-fit">
          <div className="mb-3 flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Answered: {answeredCount}</span>
            <span>Marked: {reviewCount}</span>
          </div>
          <div className="grid grid-cols-5 gap-2 lg:grid-cols-4">
            {questions.map((q, i) => {
              const a = answers[q._id];
              return (
                <button
                  key={q._id}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors",
                    i === index && "ring-2 ring-violet-500",
                    a.markedForReview
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                      : a.selectedAnswer != null
                        ? "bg-violet-600 text-white"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  )}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <Button className="mt-4 w-full" size="sm" icon={<FiFlag />} onClick={() => handleSubmit(false)} loading={submitting}>
            Submit Test
          </Button>
        </aside>
      </div>
    </div>
  );
}
