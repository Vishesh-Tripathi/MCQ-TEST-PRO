import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiFlag } from "react-icons/fi";
import { fetchQuizQuestions, checkAnswer, type QuestionSelection } from "../api/questions";
import { submitQuizAttempt } from "../api/quiz";
import type { QuizQuestion } from "../types";
import { QuizHeader } from "../components/quiz/QuizHeader";
import { QuestionCard, type RevealState } from "../components/quiz/QuestionCard";
import { Button } from "../components/ui/Button";
import { Spinner } from "../components/ui/Spinner";

interface AnswerState {
  selectedAnswer: number | null;
  reveal: RevealState | null;
}

const DEFAULT_SELECTION: QuestionSelection = { mode: "random", count: 10 };

export default function PracticeQuizPage() {
  const { groupId } = useParams<{ groupId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const selection = (location.state as { selection?: QuestionSelection } | null)?.selection ?? DEFAULT_SELECTION;

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const startTime = useRef(Date.now());

  useEffect(() => {
    if (!groupId) return;
    let cancelled = false;
    fetchQuizQuestions(groupId, selection)
      .then((qs) => {
        if (cancelled) return;
        setQuestions(qs);
        setAnswers(Object.fromEntries(qs.map((q) => [q._id, { selectedAnswer: null, reveal: null }])));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupId]);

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
  const correctSoFar = Object.values(answers).filter((a) => a.reveal?.isCorrect).length;

  async function handleSelect(choiceNumber: number) {
    if (currentAnswer.reveal || checking) return;
    setChecking(true);
    try {
      const result = await checkAnswer(current._id, choiceNumber);
      setAnswers((prev) => ({
        ...prev,
        [current._id]: {
          selectedAnswer: choiceNumber,
          reveal: {
            correctAnswer: result.correctAnswer,
            isCorrect: result.isCorrect,
            explanation: result.explanation,
          },
        },
      }));
    } finally {
      setChecking(false);
    }
  }

  function goNext() {
    if (index < questions.length - 1) setIndex((i) => i + 1);
  }

  function goPrev() {
    if (index > 0) setIndex((i) => i - 1);
  }

  async function handleFinish() {
    if (!groupId) return;
    setSubmitting(true);
    try {
      const timeTaken = Math.round((Date.now() - startTime.current) / 1000);
      const attempt = await submitQuizAttempt({
        groupId,
        mode: "practice",
        timeTaken,
        answers: questions.map((q) => ({
          questionId: q._id,
          selectedAnswer: answers[q._id]?.selectedAnswer ?? null,
          markedForReview: false,
        })),
      });
      navigate(`/results/${attempt._id}`, { replace: true });
    } finally {
      setSubmitting(false);
    }
  }

  function handleExit() {
    if (window.confirm("Leave this practice session? Your progress will be lost.")) {
      navigate(`/groups/${groupId}`);
    }
  }

  const isLast = index === questions.length - 1;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <QuizHeader
        title="Practice Mode"
        progress={((index + 1) / questions.length) * 100}
        onExit={handleExit}
        right={
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            Score: {correctSoFar}/{questions.length}
          </span>
        }
      />

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <QuestionCard
          question={current}
          index={index}
          total={questions.length}
          selectedAnswer={currentAnswer.selectedAnswer}
          onSelect={handleSelect}
          reveal={currentAnswer.reveal}
          disabled={checking}
        />

        <div className="mt-6 flex items-center justify-between gap-3">
          <Button variant="secondary" icon={<FiArrowLeft />} onClick={goPrev} disabled={index === 0}>
            Previous
          </Button>

          {isLast ? (
            <Button icon={<FiFlag />} onClick={handleFinish} loading={submitting}>
              Finish Practice
            </Button>
          ) : (
            <Button icon={<FiArrowRight />} onClick={goNext}>
              {currentAnswer.reveal ? "Next" : "Skip"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
