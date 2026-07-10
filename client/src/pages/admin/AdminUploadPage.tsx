import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { FiUploadCloud, FiArrowLeft, FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import { fetchGroup, uploadExcel } from "../../api/groups";
import type { QuestionGroup, UploadSummary } from "../../types";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { getErrorMessage } from "../../utils/getErrorMessage";

export default function AdminUploadPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const backTo = location.pathname.startsWith("/premium") ? "/premium" : "/admin/groups";
  const [group, setGroup] = useState<QuestionGroup | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [summary, setSummary] = useState<UploadSummary | null>(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!id) return;
    fetchGroup(id).then(setGroup);
  }, [id]);

  async function handleUpload() {
    if (!id || !file) return;
    setUploading(true);
    setError("");
    setSummary(null);
    try {
      const result = await uploadExcel(id, file);
      setSummary(result);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchGroup(id).then(setGroup);
    } catch (err) {
      setError(getErrorMessage(err, "Upload failed. Please check the file and try again."));
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl p-6 sm:p-8">
      <Link
        to={backTo}
        className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-400"
      >
        <FiArrowLeft /> Back to groups
      </Link>

      <h1 className="font-display mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">Upload Questions</h1>
      {group && (
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          {group.title} &middot; currently {group.totalQuestions} questions
        </p>
      )}

      <Card className="mt-6 p-8">
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center dark:border-slate-700">
          <FiUploadCloud className="mx-auto text-4xl text-violet-500 dark:text-violet-400" />
          <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            Sheet columns: Topic, Difficulty Level, Question Text, Answer Choice 1-4, Correct Answer
          </p>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Supported formats: .xlsx, .xls (max 5MB)</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="mx-auto mt-4 block text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-violet-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-violet-500 dark:text-slate-300"
          />
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-600 dark:bg-rose-950 dark:text-rose-300">
            {error}
          </p>
        )}

        <Button className="mt-6 w-full" icon={<FiUploadCloud />} onClick={handleUpload} disabled={!file} loading={uploading}>
          Upload &amp; Process
        </Button>

        {summary && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <FiCheckCircle /> {summary.inserted} question{summary.inserted === 1 ? "" : "s"} added successfully.
            </div>
            {summary.skipped > 0 && (
              <div className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                <div className="flex items-center gap-2 font-medium">
                  <FiAlertTriangle /> {summary.skipped} row{summary.skipped === 1 ? "" : "s"} skipped.
                </div>
                <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-xs">
                  {summary.errors.map((e, i) => (
                    <li key={i}>
                      Row {e.row}: {e.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
