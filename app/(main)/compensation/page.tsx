import { DollarSign, TrendingUp, Users, Award, AlertTriangle, BarChart3 } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import PageHeader from "@/components/ui/PageHeader";
import BonusSimulator from "@/components/compensation/BonusSimulator";
import CompensationTable from "@/components/compensation/CompensationTable";
import {
  getCompensationSummary,
  getCompensationByBranch,
  getCompensationByDepartment,
  getCompensationDistribution,
} from "@/lib/helpers/compensationHelpers";
import { getCompensationRecords } from "@/lib/data/compensation";
import { EMPLOYEES } from "@/lib/data/employees";

export default function CompensationPage() {
  const summary = getCompensationSummary();
  const byBranch = getCompensationByBranch();
  const byDept = getCompensationByDepartment(10);
  const distribution = getCompensationDistribution();
  const records = getCompensationRecords();

  // Build table rows (join employees + compensation)
  const tableRows = EMPLOYEES.map(emp => {
    const rec = records.find(r => r.employeeCode === emp.employeeCode);
    return {
      employeeCode: emp.employeeCode,
      employeeId: emp.id,
      fullName: emp.fullName,
      position: emp.position,
      branchCode: emp.branchCode,
      departmentCode: emp.departmentCode,
      baseSalary: rec?.baseSalary ?? 0,
      bonus: rec?.bonus ?? 0,
      totalCompensation: rec?.totalCompensation ?? 0,
      bonusTier: rec?.bonusTier ?? ("none" as const),
      kpiScore: rec?.kpiScore ?? 0,
      performanceStatus: rec?.performanceStatus ?? ("meets" as const),
    };
  });

  return (
    <div>
      <PageHeader
        title="Compensation & Incentives"
        subtitle="Payroll overview, salary bands, bonus distribution, and incentive calculator"
      />

      {/* Overview stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard
          label="Total Monthly Payroll"
          value={`${(summary.totalMonthlyPayroll / 1000).toFixed(1)}B`}
          sub="VND (base salaries)"
          icon={DollarSign}
          iconColor="text-blue-600"
        />
        <StatCard
          label="Total Bonus Pool"
          value={`${(summary.totalBonusPool / 1000).toFixed(1)}B`}
          sub="VND monthly"
          icon={Award}
          iconColor="text-emerald-600"
        />
        <StatCard
          label="Avg Compensation"
          value={`${summary.averageCompensation.toFixed(1)}M`}
          sub="VND per employee"
          icon={BarChart3}
          iconColor="text-purple-600"
        />
        <StatCard
          label="Bonus Eligible"
          value={summary.bonusEligibleCount}
          sub={`of ${summary.totalEmployees} employees`}
          icon={TrendingUp}
          iconColor="text-green-600"
          trend="up"
          trendValue={`${Math.round((summary.bonusEligibleCount / summary.totalEmployees) * 100)}% eligible`}
        />
        <StatCard
          label="High Performers"
          value={summary.highPerformerCount}
          sub="exceeds or outstanding"
          icon={Award}
          iconColor="text-amber-600"
        />
        <StatCard
          label="At-Risk Employees"
          value={summary.atRiskCount}
          sub="KPI below threshold"
          icon={AlertTriangle}
          iconColor="text-red-600"
          trend={summary.atRiskCount > 10 ? "down" : "neutral"}
          trendValue={`${Math.round((summary.atRiskCount / summary.totalEmployees) * 100)}% of workforce`}
        />
      </div>

      {/* Branch comparison + Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Branch comparison */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
            <Users size={16} className="text-blue-600" />
            <h2 className="font-semibold text-slate-900">Branch Comparison</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Branch</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Staff</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Total (M)</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Avg (M)</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Avg KPI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {byBranch.map(b => (
                  <tr key={b.branchCode} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${
                        b.branchCode === "HO" ? "bg-blue-100 text-blue-700" :
                        b.branchCode === "CS1" ? "bg-purple-100 text-purple-700" :
                        "bg-emerald-100 text-emerald-700"
                      }`}>
                        {b.branchCode}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-slate-700">{b.headcount}</td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">{b.totalCompensation.toFixed(0)}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-700">{b.averageCompensation.toFixed(1)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-semibold ${b.averageKpiScore >= 80 ? "text-green-600" : b.averageKpiScore >= 65 ? "text-yellow-600" : "text-red-600"}`}>
                        {b.averageKpiScore}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compensation distribution */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
            <BarChart3 size={16} className="text-purple-600" />
            <h2 className="font-semibold text-slate-900">Compensation Mix</h2>
            <span className="ml-auto text-xs text-slate-400">% of total spend</span>
          </div>
          <div className="px-6 py-5 space-y-3">
            {distribution.map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-semibold text-slate-900">{item.pct}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                  />
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{item.value.toFixed(1)} M VND / month</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top departments table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-6">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <BarChart3 size={16} className="text-amber-600" />
          <h2 className="font-semibold text-slate-900">Top Departments by Compensation</h2>
          <span className="ml-auto text-xs text-slate-400">Top 10</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Department</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Headcount</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Base (M)</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Bonus (M)</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Comp (M)</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Avg KPI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {byDept.map((d, i) => (
                <tr key={d.departmentCode} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-xs font-bold text-slate-400">{i + 1}</td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-slate-800">{d.departmentCode}</span>
                    <span className="ml-2 text-xs text-slate-400">{d.headcount} staff</span>
                  </td>
                  <td className="px-4 py-3 text-right text-slate-600">{d.headcount}</td>
                  <td className="px-4 py-3 text-right font-mono text-slate-700">{d.totalBase.toFixed(1)}</td>
                  <td className="px-4 py-3 text-right font-mono text-emerald-700">{d.totalBonus.toFixed(1)}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">{d.totalCompensation.toFixed(1)}</td>
                  <td className="px-4 py-3 text-right">
                    <span className={`font-semibold ${d.averageKpiScore >= 80 ? "text-green-600" : d.averageKpiScore >= 65 ? "text-yellow-600" : "text-red-600"}`}>
                      {d.averageKpiScore}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee table */}
      <div className="mb-6">
        <CompensationTable rows={tableRows} />
      </div>

      {/* Bonus simulator */}
      <BonusSimulator />
    </div>
  );
}
