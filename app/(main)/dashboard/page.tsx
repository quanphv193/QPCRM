import { Users, Target, CheckSquare, Building2, AlertTriangle, TrendingUp, Activity } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import PageHeader from "@/components/ui/PageHeader";
import { getEmployees, getEmployeesByBranch, getDepartments } from "@/lib/helpers/orgHelpers";
import { KPIS } from "@/lib/data/kpis";
import { TASKS } from "@/lib/data/tasks";

export default function DashboardPage() {
  const allEmployees = getEmployees();
  const hoEmployees = getEmployeesByBranch("HO");
  const cs1Employees = getEmployeesByBranch("CS1");
  const cs2Employees = getEmployeesByBranch("CS2");
  const departments = getDepartments();

  const activeEmployees = allEmployees.filter((e) => e.employmentStatus === "Active").length;
  const onLeave = allEmployees.filter((e) => e.employmentStatus === "On Leave").length;

  const totalKpis = KPIS.length;
  const greenKpis = KPIS.filter((k) => k.status === "green").length;
  const redKpis = KPIS.filter((k) => k.status === "red").length;
  const yellowKpis = KPIS.filter((k) => k.status === "yellow").length;

  const totalTasks = TASKS.length;
  const activeTasks = TASKS.filter((t) => t.status === "in-progress" || t.status === "todo").length;
  const overdueTasks = TASKS.filter((t) => t.status === "overdue").length;
  const doneTasks = TASKS.filter((t) => t.status === "done").length;

  const kpiCompletionAvg = KPIS.length > 0
    ? Math.round(KPIS.reduce((acc, k) => acc + Math.min((k.actual / k.target) * 100, 100), 0) / KPIS.length)
    : 0;

  const recentTasks = TASKS.slice(0, 6);
  const criticalKpis = KPIS.filter((k) => k.status === "red").slice(0, 4);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="QPCRM Healthcare ERP — Organizational Overview"
      />

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Employees"
          value={allEmployees.length}
          sub={`${activeEmployees} active · ${onLeave} on leave`}
          icon={Users}
          iconColor="text-blue-600"
        />
        <StatCard
          label="KPI Tracker"
          value={`${kpiCompletionAvg}%`}
          sub={`${greenKpis} green · ${yellowKpis} yellow · ${redKpis} red`}
          icon={Target}
          iconColor="text-emerald-600"
          trend={kpiCompletionAvg >= 80 ? "up" : kpiCompletionAvg >= 60 ? "neutral" : "down"}
          trendValue={`${totalKpis} KPIs tracked`}
        />
        <StatCard
          label="Active Tasks"
          value={activeTasks}
          sub={`${overdueTasks} overdue · ${doneTasks} done`}
          icon={CheckSquare}
          iconColor="text-purple-600"
        />
        <StatCard
          label="Departments"
          value={departments.length}
          sub="Across HO + CS1 + CS2"
          icon={Building2}
          iconColor="text-teal-600"
        />
      </div>

      {/* Branch breakdown */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { code: "HO", name: "Head Office", employees: hoEmployees, color: "border-blue-500 bg-blue-50" },
          { code: "CS1", name: "Clinic Site 1", employees: cs1Employees, color: "border-purple-500 bg-purple-50" },
          { code: "CS2", name: "Clinic Site 2", employees: cs2Employees, color: "border-orange-500 bg-orange-50" },
        ].map(({ code, name, employees, color }) => {
          const active = employees.filter((e) => e.employmentStatus === "Active").length;
          const branchKpis = KPIS.filter((k) => k.branchCode === code);
          const branchTasks = TASKS.filter((t) => t.branchCode === code);
          return (
            <div key={code} className={`bg-white rounded-xl border-l-4 border border-slate-200 p-4 ${color}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-bold text-slate-900">{code}</div>
                  <div className="text-xs text-slate-500">{name}</div>
                </div>
                <div className="text-2xl font-bold text-slate-800">{employees.length}</div>
              </div>
              <div className="space-y-1 text-xs text-slate-500">
                <div className="flex justify-between">
                  <span>Active</span>
                  <span className="font-medium text-green-600">{active}</span>
                </div>
                <div className="flex justify-between">
                  <span>KPIs</span>
                  <span className="font-medium">{branchKpis.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Tasks</span>
                  <span className="font-medium">{branchTasks.filter((t) => t.status !== "done").length}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <CheckSquare size={16} className="text-purple-600" />
              Recent Tasks
            </h2>
            <a href="/tasks" className="text-xs text-blue-600 hover:underline">View all →</a>
          </div>
          <div className="space-y-2">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${task.status === "done" ? "bg-green-500" : task.status === "overdue" ? "bg-red-500" : task.status === "in-progress" ? "bg-blue-500" : "bg-slate-300"}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-slate-700 truncate">{task.title}</div>
                  <div className="text-xs text-slate-400">{task.departmentCode} · {task.branchCode}</div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${task.priority === "critical" ? "bg-red-100 text-red-700" : task.priority === "high" ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-600"}`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Critical KPIs */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <AlertTriangle size={16} className="text-red-500" />
              Off-Track KPIs
            </h2>
            <a href="/kpi" className="text-xs text-blue-600 hover:underline">View all →</a>
          </div>
          {criticalKpis.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-slate-400">
              <TrendingUp size={32} className="text-green-400 mb-2" />
              <span className="text-sm">All KPIs on track!</span>
            </div>
          ) : (
            <div className="space-y-3">
              {criticalKpis.map((kpi) => {
                const completion = Math.round(Math.min((kpi.actual / kpi.target) * 100, 100));
                return (
                  <div key={kpi.id} className="border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div>
                        <div className="text-sm font-medium text-slate-800">{kpi.name}</div>
                        <div className="text-xs text-slate-400">{kpi.departmentCode} · {kpi.branchCode}</div>
                      </div>
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">{completion}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${completion}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* KPI summary */}
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-lg font-bold text-green-600">{greenKpis}</div>
              <div className="text-xs text-slate-400">On Track</div>
            </div>
            <div>
              <div className="text-lg font-bold text-yellow-500">{yellowKpis}</div>
              <div className="text-xs text-slate-400">At Risk</div>
            </div>
            <div>
              <div className="text-lg font-bold text-red-500">{redKpis}</div>
              <div className="text-xs text-slate-400">Off Track</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-6 grid grid-cols-4 gap-3">
        {[
          { href: "/hr", label: "People & HR", icon: Users, count: allEmployees.length, sub: "employees" },
          { href: "/departments", label: "Departments", icon: Building2, count: departments.length, sub: "departments" },
          { href: "/kpi", label: "KPI Tracker", icon: Target, count: totalKpis, sub: "KPIs" },
          { href: "/tasks", label: "Task Manager", icon: Activity, count: totalTasks, sub: "tasks" },
        ].map(({ href, label, icon: Icon, count, sub }) => (
          <a key={href} href={href} className="bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all group">
            <Icon size={20} className="text-slate-400 group-hover:text-blue-600 transition-colors mb-2" />
            <div className="font-semibold text-slate-700 text-sm">{label}</div>
            <div className="text-slate-400 text-xs">{count} {sub}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
