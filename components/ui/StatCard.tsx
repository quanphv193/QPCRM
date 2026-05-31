import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon?: LucideIcon;
  iconColor?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

export default function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  iconColor = "text-blue-600",
  trend,
  trendValue,
  className = "",
}: StatCardProps) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow ${className}`}>
      {Icon && (
        <div className={`flex-shrink-0 p-2.5 rounded-lg bg-slate-50 ${iconColor}`}>
          <Icon size={20} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-sm text-slate-500 font-medium truncate">{label}</div>
        <div className="text-2xl font-bold text-slate-900 mt-0.5">{value}</div>
        {sub && <div className="text-xs text-slate-400 mt-0.5">{sub}</div>}
        {trendValue && (
          <div className={`text-xs mt-1 font-medium ${trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-slate-400"}`}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
          </div>
        )}
      </div>
    </div>
  );
}
