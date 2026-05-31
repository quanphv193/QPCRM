import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Users, CheckSquare, Target, AlertTriangle, Building2,
  TrendingUp, TrendingDown, ChevronRight, User
} from "lucide-react";
import Badge, { StatusBadge } from "@/components/ui/Badge";
import { getDepartmentByCode, getEmployeesByDepartment, getDepartmentManager, getInitials, getAvatarColor } from "@/lib/helpers/orgHelpers";
import { getDepartmentTaskSummary } from "@/lib/helpers/taskHelpers";
import { getDepartmentKpiSummary, getKPIsByDepartment } from "@/lib/helpers/kpiHelpers";
import { DEPARTMENTS } from "@/lib/data/departments";
import { DIVISIONS } from "@/lib/data/divisions";

export async function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ id: d.code }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function DepartmentDetailPage({ params }: Props) {
  const { id } = await params;
  const department = getDepartmentByCode(id);
  if (!department) notFound();

  const employees = getEmployeesByDepartment(id);
  const manager = getDepartmentManager(id);
  const tasks = getDepartmentTaskSummary(id);
  const kpis = getDepartmentKpiSummary(id);
  const kpiList = getKPIsByDepartment(id);
  const division = DIVISIONS.find((d) => d.code === department.divisionCode);

  const branchVariant = department.branchCode === "HO" ? "blue" : department.branchCode === "CS1" ? "purple" : "orange";

  return (
    <div>
      <div className="mb-4">
        <Link href="/departments" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-600 transition-colors">
          <ArrowLeft size={16} />
          Back to Departments
        </Link>
      </div>

      {/* Department header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${department.branchCode === "HO" ? "bg-blue-100 text-blue-700" : department.branchCode === "CS1" ? "bg-purple-100 text-purple-700" : "bg-orange-100 text-orange-700"}`}>
              <Building2 size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{department.name}</h1>
              <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                <span>{department.code}</span>
                <span>·</span>
                {division && <span>{division.name}</span>}
              </div>
              {department.description && (
                <p className="text-sm text-slate-500 mt-2 max-w-xl">{department.description}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <Badge variant={branchVariant as "blue" | "purple" | "orange"}>{department.branchCode}</Badge>
            <Badge variant={department.isActive ? "green" : "red"}>{department.isActive ? "Active" : "Inactive"}</Badge>
          </div>
        </div>

        {manager && (
          <div className="mt-5 pt-5 border-t border-slate-100 flex items-center gap-3">
            <span className="text-xs text-slate-400">Department Manager:</span>
            <Link href={`/hr/${manager.id}`} className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${getAvatarColor(manager.employeeCode)}`}>
                {getInitials(manager.fullName)}
              </div>
              <span className="text-sm font-medium text-slate-700 hover:text-blue-600">{manager.fullName}</span>
              <span className="text-xs text-slate-400">— {manager.position}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <Users size={18} className="text-blue-500 mx-auto mb-1" />
          <div className="text-2xl font-bold text-slate-900">{employees.length}</div>
          <div className="text-xs text-slate-400">Employees</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <CheckSquare size={18} className="text-purple-500 mx-auto mb-1" />
          <div className="text-2xl font-bold text-slate-900">{tasks.active}</div>
          <div className="text-xs text-slate-400">Active Tasks</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <AlertTriangle size={18} className={`mx-auto mb-1 ${tasks.overdue > 0 ? "text-red-500" : "text-slate-300"}`} />
          <div className={`text-2xl font-bold ${tasks.overdue > 0 ? "text-red-600" : "text-slate-900"}`}>{tasks.overdue}</div>
          <div className="text-xs text-slate-400">Overdue</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <Target size={18} className="text-emerald-500 mx-auto mb-1" />
          <div className="text-2xl font-bold text-slate-900">{kpis.total}</div>
          <div className="text-xs text-slate-400">KPIs</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
          <TrendingUp size={18} className="text-teal-500 mx-auto mb-1" />
          <div className="text-2xl font-bold text-slate-900">{Math.round(kpis.averageCompletion)}%</div>
          <div className="text-xs text-slate-400">Avg KPI</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Employee list */}
        <div className="col-span-2">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Users size={16} className="text-blue-600" />
              Team Members ({employees.length})
            </h2>
            {employees.length === 0 ? (
              <p className="text-sm text-slate-400 italic">No employees in this department</p>
            ) : (
              <div className="space-y-2">
                {employees.map((emp) => (
                  <Link key={emp.id} href={`/hr/${emp.id}`}>
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-colors cursor-pointer">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${getAvatarColor(emp.employeeCode)}`}>
                        {getInitials(emp.fullName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-800">{emp.fullName}</span>
                          {emp.managerEmployeeCode === undefined && <Badge variant="red" size="sm">Top</Badge>}
                        </div>
                        <div className="text-xs text-slate-400">{emp.position} · {emp.employeeCode}</div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StatusBadge status={emp.employmentStatus} />
                        <ChevronRight size={14} className="text-slate-300" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Task summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
              <CheckSquare size={15} className="text-purple-600" />
              Task Summary
            </h2>
            <div className="space-y-2">
              {[
                { label: "Total Tasks", value: tasks.total, color: "text-slate-700" },
                { label: "Active", value: tasks.active, color: "text-blue-600" },
                { label: "Completed", value: tasks.done, color: "text-green-600" },
                { label: "Overdue", value: tasks.overdue, color: "text-red-600" },
                { label: "High Priority", value: tasks.highPriority, color: "text-orange-600" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between text-sm py-1 border-b border-slate-100 last:border-0">
                  <span className="text-slate-500">{label}</span>
                  <span className={`font-bold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* KPI summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
              <Target size={15} className="text-emerald-600" />
              KPI Summary
            </h2>
            {kpis.total === 0 ? (
              <p className="text-xs text-slate-400 italic">No KPIs for this department</p>
            ) : (
              <>
                <div className="flex h-3 rounded-full overflow-hidden gap-0.5 mb-3">
                  {kpis.green > 0 && <div className="bg-green-500" style={{ width: `${(kpis.green / kpis.total) * 100}%` }} />}
                  {kpis.yellow > 0 && <div className="bg-yellow-400" style={{ width: `${(kpis.yellow / kpis.total) * 100}%` }} />}
                  {kpis.red > 0 && <div className="bg-red-500" style={{ width: `${(kpis.red / kpis.total) * 100}%` }} />}
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500" />On Track</span><span className="font-medium text-green-700">{kpis.green}</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-400" />At Risk</span><span className="font-medium text-yellow-700">{kpis.yellow}</span></div>
                  <div className="flex items-center justify-between"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" />Off Track</span><span className="font-medium text-red-700">{kpis.red}</span></div>
                </div>
                {kpiList.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                    {kpiList.slice(0, 3).map((kpi) => {
                      const pct = Math.round(Math.min((kpi.actual / kpi.target) * 100, 100));
                      return (
                        <div key={kpi.id}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-600 truncate">{kpi.name}</span>
                            <span className="text-slate-400 ml-2">{pct}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${kpi.status === "green" ? "bg-green-500" : kpi.status === "yellow" ? "bg-yellow-400" : "bg-red-500"}`} style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Organization context */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-3">
              <Building2 size={15} className="text-teal-600" />
              Organization
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-400">Branch</span>
                <Badge variant={branchVariant as "blue" | "purple" | "orange"}>{department.branchCode}</Badge>
              </div>
              {division && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Division</span>
                  <span className="text-xs font-medium text-slate-700">{division.name}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-400">Dept Code</span>
                <span className="text-xs font-medium text-slate-700">{department.code}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Status</span>
                <Badge variant={department.isActive ? "green" : "red"}>{department.isActive ? "Active" : "Inactive"}</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
