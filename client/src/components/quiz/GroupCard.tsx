import { Link } from "react-router-dom";
import { FiHelpCircle, FiPlay } from "react-icons/fi";
import type { QuestionGroup } from "../../types";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { difficultyTone } from "../../utils/format";

export function GroupCard({ group }: { group: QuestionGroup }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative h-32 bg-gradient-to-br from-violet-500 to-fuchsia-500">
        {group.thumbnail ? (
          <img src={group.thumbnail} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="font-display flex h-full items-center justify-center text-4xl font-extrabold text-white/40">
            {group.title.slice(0, 1)}
          </div>
        )}
        <Badge tone={difficultyTone(group.difficulty)} className="absolute right-3 top-3">
          {group.difficulty}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Badge tone="slate" className="w-fit">
          {group.category}
        </Badge>
        <h3 className="font-display font-semibold text-slate-900 dark:text-slate-100">{group.title}</h3>
        <p className="line-clamp-2 flex-1 text-sm text-slate-500 dark:text-slate-400">{group.description}</p>
        <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
          <FiHelpCircle /> {group.totalQuestions} questions
        </div>
        <div className="mt-2 flex gap-2">
          <Link to={`/groups/${group._id}?mode=practice`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              Practice
            </Button>
          </Link>
          <Link to={`/groups/${group._id}?mode=mock`} className="flex-1">
            <Button size="sm" icon={<FiPlay />} className="w-full">
              Mock Test
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
