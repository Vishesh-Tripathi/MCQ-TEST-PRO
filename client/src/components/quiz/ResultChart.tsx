import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useTheme } from "../../context/ThemeContext";

interface ResultChartProps {
  correctCount: number;
  wrongCount: number;
  unattemptedCount: number;
  accuracy: number;
}

const COLORS = {
  correct: "#10b981",
  wrong: "#f43f5e",
  unattempted: "#94a3b8",
};

export function ResultChart({ correctCount, wrongCount, unattemptedCount, accuracy }: ResultChartProps) {
  const { theme } = useTheme();
  const surfaceColor = theme === "dark" ? "#0f172a" : "#fcfcfb";
  const data = [
    { name: "Correct", value: correctCount, color: COLORS.correct },
    { name: "Wrong", value: wrongCount, color: COLORS.wrong },
    { name: "Unattempted", value: unattemptedCount, color: COLORS.unattempted },
  ].filter((d) => d.value > 0);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-56 w-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={72}
              outerRadius={100}
              paddingAngle={data.length > 1 ? 3 : 0}
              stroke={surfaceColor}
              strokeWidth={2}
              startAngle={90}
              endAngle={-270}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-extrabold text-slate-800 dark:text-slate-100">{accuracy}%</span>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Accuracy</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <LegendItem color={COLORS.correct} label="Correct" value={correctCount} />
        <LegendItem color={COLORS.wrong} label="Wrong" value={wrongCount} />
        <LegendItem color={COLORS.unattempted} label="Unattempted" value={unattemptedCount} />
      </div>
    </div>
  );
}

function LegendItem({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-semibold text-slate-800 dark:text-slate-100">{value}</span>
    </div>
  );
}
