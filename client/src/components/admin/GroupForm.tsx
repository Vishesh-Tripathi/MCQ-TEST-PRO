import { useForm } from "react-hook-form";
import type { GroupInput } from "../../api/groups";
import type { Difficulty, QuestionGroup } from "../../types";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

interface GroupFormProps {
  initial?: QuestionGroup;
  onSubmit: (data: GroupInput) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function GroupForm({ initial, onSubmit, onCancel, submitLabel = "Save" }: GroupFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GroupInput>({
    defaultValues: initial
      ? {
          title: initial.title,
          description: initial.description,
          thumbnail: initial.thumbnail,
          category: initial.category,
          difficulty: initial.difficulty,
        }
      : { difficulty: "Medium", title: "", description: "", thumbnail: "", category: "" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      <Input label="Title" error={errors.title?.message} {...register("title", { required: "Title is required" })} />
      <Input
        label="Category"
        error={errors.category?.message}
        {...register("category", { required: "Category is required" })}
      />
      <Input label="Thumbnail URL (optional)" {...register("thumbnail")} />
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Difficulty</label>
        <select
          {...register("difficulty")}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          {DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
        <textarea
          {...register("description")}
          rows={3}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" loading={isSubmitting}>
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
