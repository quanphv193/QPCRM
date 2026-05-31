import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import Badge, { StatusBadge } from "@/components/ui/Badge";
import { getKpiCompletionRate } from "@/lib/helpers/kpiHelpers";
import type { KPI } from "@/lib/types";

interface KpiCardProps {
  kpi: KPI;
  showDepartment?: boolean;
}

const categoryColors: Record<string, string> = {
  financial: "text-emerald-600 bg-emerald-50",
  clinical: "text-blue-600 bg-blue-50",
  operational: "text-orange-600 bg-orange-50",
  hr: "text-purple-600 bg-purple-50",
  quality: "text-teal-600 bg-teal-50",
  technology: "text-indigo-600 bg-indigo-50",
  compliance: "text-rose-600 bg-rose-50",
};

export default function KpiCard({ kpi, showDepartment = false }: KpiCardProps) {
  const completion = getKpiCompletionRate(kpi);
  const progressWidth = Math.min(completion, 100);
  const progressColor = kpi.status === "green" ? "bg-green-500" : kpi.status === "yellow" ? "bg-yellow-400" : "bg-red-500";
  const catStyle = categoryColors[kpi.category] || "text-slate-600 bg-slate-50";

  const TrendIcon = completion >= 90 ? TrendingUp : completion >= 70 ? Minus : TrendingDown;
  const trendColor = completion >= 90 ? "text-green-600" : completion >= 70 ? "text-yellow-600" : "text-red-600";

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${catStyle}`}>{kpi.category}</span>
            <span className="text-xs text-slate-400">{kpi.code}</span>
          </div>
          <h3 className="text-sm font-semibold text-slate-900 leading-tight">{kpi.name}</h3>
          {showDepartment && <p className="text-xs text-slate-400 mt-0.5">{kpi.departmentCode} · {kpi.branchCode}</p>}
        </div>
        <StatusBadge status={kpi.status} />
      </div>

      {/* Values */}
      <div className="flex items-end justify-between mb-2">
        <div>
          <div className="text-xl font-bold text-slate-900">{kpi.actual.toLocaleString()}</div>
          <div className="text-xs text-slate-400">of {kpi.target.toLocaleString()} {kpi.unit}</div>
        </div>
        <div className={`flex items-center gap-1 text-sm font-bold ${trendColor}`}>
          <TrendIcon size={16} />
          {Math.round(completion)}%
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
          style={{ width: `${progressWidth}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
        <span>{kpi.period}</span>
        <span>{kpi.description.slice(0, 40)}{kpi.description.length > 40 ? "..." : ""}</span>
      </div>
    </div>
  );
}
