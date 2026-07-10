import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { FiArrowLeft, FiTrash2, FiUpload } from "react-icons/fi";
import { fetchAdminQuestions, deleteQuestion } from "../../api/questions";
import { fetchGroup } from "../../api/groups";
import type { AdminQuestion, QuestionGroup } from "../../types";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Spinner } from "../../components/ui/Spinner";
import { EmptyState } from "../../components/ui/EmptyState";

const LETTERS = ["A", "B", "C", "D"];

export default function AdminQuestionsPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const isPremiumScope = location.pathname.startsWith("/premium");
  const backTo = isPremiumScope ? "/premium" : "/admin/groups";
  const uploadTo = isPremiumScope ? `/premium/groups/${id}/upload` : `/admin/groups/${id}/upload`;
  const [group, setGroup] = useState<QuestionGroup | null>(null);
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  function load() {
    if (!id) return;
    setLoading(true);
    Promise.all([fetchGroup(id), fetchAdminQuestions(id)])
      .then(([g, qs]) => {
        setGroup(g);
        setQuestions(qs);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleDelete(questionId: string) {
    if (!window.confirm("Delete this question?")) return;
    await deleteQuestion(questionId);
    setQuestions((qs) => qs.filter((q) => q._id !== questionId));
  }

  return (
    <div className="p-6 sm:p-8">
      <Link
        to={backTo}
        className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-400"
      >
        <FiArrowLeft /> Back to groups
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {group?.title ?? "Questions"}
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{questions.length} questions in this group</p>
        </div>
        {id && (
          <Link to={uploadTo}>
            <Button icon={<FiUpload />}>Upload More</Button>
          </Link>
        )}
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-violet-600" />
          </div>
        ) : questions.length === 0 ? (
          <EmptyState title="No questions yet" description="Upload an Excel sheet to add questions to this group." />
        ) : (
          <div className="grid gap-4">
            {questions.map((q, i) => (
              <Card key={q._id} className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                      <span>#{i + 1}</span>
                      {q.topic && <Badge tone="slate">{q.topic}</Badge>}
                      {q.difficultyLevel && <Badge tone="violet">{q.difficultyLevel}</Badge>}
                    </div>
                    <p className="font-display mt-2 font-semibold text-slate-900 dark:text-slate-100">
                      {q.questionText}
                    </p>
                    <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                      {q.choices.map((choice, ci) => (
                        <div
                          key={ci}
                          className={`rounded-lg px-3 py-1.5 text-sm ${
                            ci + 1 === q.correctAnswer
                              ? "bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950 dark:text-emerald-300"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {LETTERS[ci]}. {choice}
                        </div>
                      ))}
                    </div>
                    {q.explanation && (
                      <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Explanation: {q.explanation}</p>
                    )}
                  </div>
                  <Button variant="danger" size="sm" icon={<FiTrash2 />} onClick={() => handleDelete(q._id)}>
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
