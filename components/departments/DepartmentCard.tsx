import Link from "next/link";
import { Users, CheckSquare, AlertTriangle, Target, TrendingUp } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { getDepartmentHeadcount, getDepartmentManager } from "@/lib/helpers/orgHelpers";
import { getDepartmentTaskSummary } from "@/lib/helpers/taskHelpers";
import { getDepartmentKpiSummary } from "@/lib/helpers/kpiHelpers";
import type { Department } from "@/lib/types";

interface DepartmentCardProps {
  department: Department;
}

export default function DepartmentCard({ department }: DepartmentCardProps) {
  const headcount = getDepartmentHeadcount(department.code);
  const manager = getDepartmentManager(department.code);
  const tasks = getDepartmentTaskSummary(department.code);
  const kpis = getDepartmentKpiSummary(department.code);

  const kpiHealthVariant =
    kpis.red > 0 ? "red" : kpis.yellow > 0 ? "yellow" : kpis.total > 0 ? "green" : "gray";

  const branchVariant = department.branchCode === "HO" ? "blue" : department.branchCode === "CS1" ? "purple" : "orange";

  return (
    <Link href={`/departments/${department.code}`}>
      <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-all duration-200 cursor-pointer h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-900 text-sm leading-tight">{department.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{department.code}</p>
          </div>
          <Badge variant={branchVariant as "blue" | "purple" | "orange"}>{department.branchCode}</Badge>
        </div>

        {/* Manager */}
        {manager && (
          <div className="text-xs text-slate-500 mb-3 truncate">
            <span className="text-slate-400">Manager: </span>
            <span className="font-medium">{manager.fullName}</span>
          </div>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-2.5 py-2">
            <Users size={13} className="text-slate-400" />
            <div>
              <div className="text-xs font-bold text-slate-700">{headcount}</div>
              <div className="text-xs text-slate-400" style={{ fontSize: "10px" }}>Staff</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-2.5 py-2">
            <CheckSquare size={13} className="text-slate-400" />
            <div>
              <div className="text-xs font-bold text-slate-700">{tasks.active}</div>
              <div className="text-xs text-slate-400" style={{ fontSize: "10px" }}>Active Tasks</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-2.5 py-2">
            <AlertTriangle size={13} className={tasks.overdue > 0 ? "text-red-400" : "text-slate-300"} />
            <div>
              <div className={`text-xs font-bold ${tasks.overdue > 0 ? "text-red-600" : "text-slate-700"}`}>{tasks.overdue}</div>
              <div className="text-xs text-slate-400" style={{ fontSize: "10px" }}>Overdue</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg px-2.5 py-2">
            <Target size={13} className="text-slate-400" />
            <div>
              <div className="text-xs font-bold text-slate-700">{kpis.total}</div>
              <div className="text-xs text-slate-400" style={{ fontSize: "10px" }}>KPIs</div>
            </div>
          </div>
        </div>

        {/* KPI health */}
        {kpis.total > 0 && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <TrendingUp size={11} />
              KPI Health
            </div>
            <div className="flex items-center gap-1">
              {kpis.green > 0 && <span className="w-2 h-2 rounded-full bg-green-500" title={`${kpis.green} green`} />}
              {kpis.yellow > 0 && <span className="w-2 h-2 rounded-full bg-yellow-400" title={`${kpis.yellow} yellow`} />}
              {kpis.red > 0 && <span className="w-2 h-2 rounded-full bg-red-500" title={`${kpis.red} red`} />}
              <Badge variant={kpiHealthVariant as "green" | "yellow" | "red" | "gray"} size="sm">
                {Math.round(kpis.averageCompletion)}%
              </Badge>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
