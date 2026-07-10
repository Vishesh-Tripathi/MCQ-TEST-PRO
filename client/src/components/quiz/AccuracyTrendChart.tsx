import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { useTheme } from "../../context/ThemeContext";

interface TrendPoint {
  label: string;
  accuracy: number;
}

export function AccuracyTrendChart({ data }: { data: TrendPoint[] }) {
  const { theme } = useTheme();
  const gridColor = theme === "dark" ? "#334155" : "#e2e8f0";
  const tickColor = "#94a3b8";

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: tickColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
          <YAxis
            tick={{ fontSize: 12, fill: tickColor }}
            axisLine={false}
            tickLine={false}
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            formatter={(value) => [`${value}%`, "Accuracy"]}
            contentStyle={{
              borderRadius: 12,
              border: `1px solid ${gridColor}`,
              fontSize: 13,
              background: theme === "dark" ? "#0f172a" : "#ffffff",
              color: theme === "dark" ? "#e2e8f0" : "#0f172a",
            }}
          />
          <Line
            type="monotone"
            dataKey="accuracy"
            stroke="#7c3aed"
            strokeWidth={2}
            dot={{ r: 4, fill: "#7c3aed" }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
