import type { ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { ProgressBar } from "../ui/ProgressBar";

interface QuizHeaderProps {
  title: string;
  progress: number;
  right?: ReactNode;
  onExit: () => void;
}

export function QuizHeader({ title, progress, right, onExit }: QuizHeaderProps) {
  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          onClick={onExit}
          className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-rose-600"
        >
          <FiX /> Exit
        </button>
        <span className="font-display hidden text-sm font-semibold text-slate-700 sm:block">{title}</span>
        <div className="flex items-center gap-3">{right}</div>
      </div>
      <ProgressBar value={progress} className="rounded-none" />
    </div>
  );
}
