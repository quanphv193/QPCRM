import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, Building2, Users, Target,
  CheckSquare, AlertTriangle, TrendingUp, User, ChevronRight, Briefcase,
  Shield, Clock
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import Badge, { StatusBadge } from "@/components/ui/Badge";
import { getEmployeeById, getManager, getDirectReports, getReportingChain, getInitials, getAvatarColor, getDepartmentByCode } from "@/lib/helpers/orgHelpers";
import { getEmployeeTaskSummary } from "@/lib/helpers/taskHelpers";
import { getEmployeeKpiSummary, getKPIsByEmployee } from "@/lib/helpers/kpiHelpers";
import { EMPLOYEES } from "@/lib/data/employees";

// Generate static params for all employees
export async function generateStaticParams() {
  return EMPLOYEES.map((e) => ({ id: e.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EmployeeDetailPage({ params }: Props) {
  const { id } = await params;
  const employee = getEmployeeById(id);
  if (!employee) notFound();

  const manager = getManager(employee.managerEmployeeCode);
  const directReports = getDirectReports(employee.employeeCode);
  const reportingChain = getReportingChain(employee.employeeCode);
  const department = getDepartmentByCode(employee.departmentCode);
  const taskSummary = getEmployeeTaskSummary(employee.employeeCode);
  const kpiSummary = getEmployeeKpiSummary(employee.employeeCode);
  const ownedKpis = getKPIsByEmployee(employee.employeeCode);

  const initials = getInitials(employee.fullName);
  const avatarColor = getAvatarColor(employee.employeeCode);

  const levelBadge: Record<string, BadgeVariant> = {
    "C-Level": "red", "Director": "purple", "Manager": "blue", "Leader": "green", "Specialist": "gray", "Staff": "gray",
  };
  type BadgeVariant = "red" | "purple" | "blue" | "green" | "gray";

  return (
    <div>
      <div className="mb-4">
        <Link href="/hr" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-600 transition-colors">
          <ArrowLeft size={16} />
          Back to People & HR
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left column — Profile */}
        <div className="col-span-1 space-y-5">
          {/* Profile card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 ${avatarColor}`}>
              {initials}
            </div>
            <h1 className="text-lg font-bold text-slate-900">{employee.fullName}</h1>
            <p className="text-sm text-slate-500 mt-1">{employee.position}</p>
            <div className="flex flex-wrap justify-center gap-2 mt-3">
              <Badge variant={levelBadge[employee.level] || "gray"}>{employee.level}</Badge>
              <StatusBadge status={employee.employmentStatus} />
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-400">
              <span className="font-medium text-slate-600">{employee.employeeCode}</span>
            </div>
          </div>

          {/* Contact info */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Contact & Work</h3>
            <div className="space-y-3">
              {employee.email && (
                <div className="flex items-center gap-2.5 text-sm">
                  <Mail size={15} className="text-slate-400 flex-shrink-0" />
                  <span className="text-slate-700 truncate">{employee.email}</span>
                </div>
              )}
              {employee.phone && (
                <div className="flex items-center gap-2.5 text-sm">
                  <Phone size={15} className="text-slate-400 flex-shrink-0" />
                  <span className="text-slate-700">{employee.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5 text-sm">
                <MapPin size={15} className="text-slate-400 flex-shrink-0" />
                <span className="text-slate-700">{employee.workLocation}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Calendar size={15} className="text-slate-400 flex-shrink-0" />
                <span className="text-slate-700">Joined {employee.startDate}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <Briefcase size={15} className="text-slate-400 flex-shrink-0" />
                <span className="text-slate-700">{employee.employmentType}</span>
              </div>
            </div>
          </div>

          {/* Organization scope */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Organization</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Branch</span>
                <Badge variant={employee.branchCode === "HO" ? "blue" : employee.branchCode === "CS1" ? "purple" : "orange"}>
                  {employee.branchCode}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm py-1 border-t border-slate-100">
                <span className="text-slate-400">Division</span>
                <span className="font-medium text-slate-700 text-xs">{employee.divisionCode}</span>
              </div>
              <div className="flex items-center justify-between text-sm py-1 border-t border-slate-100">
                <span className="text-slate-400">Department</span>
                <Link href={`/departments/${employee.departmentCode}`} className="text-xs text-blue-600 hover:underline font-medium">
                  {department?.name || employee.departmentCode}
                </Link>
              </div>
              {employee.teamCode && (
                <div className="flex items-center justify-between text-sm py-1 border-t border-slate-100">
                  <span className="text-slate-400">Team</span>
                  <span className="text-xs font-medium text-slate-700">{employee.teamCode}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm py-1 border-t border-slate-100">
                <span className="text-slate-400">Role</span>
                <Badge variant="gray">{employee.role}</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Right columns — Details */}
        <div className="col-span-2 space-y-5">
          {/* Reporting Line */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Users size={16} className="text-blue-600" />
              Reporting Line
            </h2>

            {/* Chain to top */}
            {reportingChain.length > 0 && (
              <div className="mb-4 p-3 bg-slate-50 rounded-lg">
                <div className="text-xs text-slate-400 mb-2">Hierarchy (top → {employee.firstName})</div>
                <div className="flex items-center flex-wrap gap-1 text-xs">
                  {[...reportingChain].reverse().map((e, i) => (
                    <span key={e.id} className="flex items-center gap-1">
                      {i > 0 && <ChevronRight size={10} className="text-slate-300" />}
                      <Link href={`/hr/${e.id}`} className="text-blue-600 hover:underline">{e.fullName}</Link>
                    </span>
                  ))}
                  <ChevronRight size={10} className="text-slate-300" />
                  <span className="font-semibold text-slate-700">{employee.firstName}</span>
                </div>
              </div>
            )}

            {/* Direct manager */}
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0">
                <div className="text-xs text-slate-400 mb-1">Reports To</div>
                {manager ? (
                  <Link href={`/hr/${manager.id}`}>
                    <div className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold ${getAvatarColor(manager.employeeCode)}`}>
                        {getInitials(manager.fullName)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-800">{manager.fullName}</div>
                        <div className="text-xs text-slate-400">{manager.position}</div>
                        <Badge variant="gray" size="sm">{manager.employeeCode}</Badge>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg text-slate-400 text-sm">
                    <Shield size={14} />
                    Top of hierarchy
                  </div>
                )}
              </div>

              {/* Direct reports */}
              <div className="flex-1 min-w-0">
                <div className="text-xs text-slate-400 mb-1">Direct Reports ({directReports.length})</div>
                {directReports.length === 0 ? (
                  <div className="text-sm text-slate-400 italic">No direct reports</div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {directReports.slice(0, 6).map((report) => (
                      <Link key={report.id} href={`/hr/${report.id}`}>
                        <div className="flex items-center gap-2 p-2 border border-slate-100 rounded-lg hover:border-blue-200 hover:bg-blue-50 transition-colors cursor-pointer">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ${getAvatarColor(report.employeeCode)}`}>
                            {getInitials(report.fullName)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-slate-700 truncate">{report.fullName}</div>
                            <div className="text-xs text-slate-400 truncate">{report.position}</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                    {directReports.length > 6 && (
                      <div className="flex items-center gap-2 p-2 border border-dashed border-slate-200 rounded-lg text-xs text-slate-400">
                        +{directReports.length - 6} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Task Summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <CheckSquare size={16} className="text-purple-600" />
              Task Summary
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Assigned", value: taskSummary.assigned, color: "text-blue-600 bg-blue-50" },
                { label: "Created", value: taskSummary.created, color: "text-purple-600 bg-purple-50" },
                { label: "Reviewing", value: taskSummary.reviewing, color: "text-teal-600 bg-teal-50" },
                { label: "Overdue", value: taskSummary.overdue, color: "text-red-600 bg-red-50" },
                { label: "High Priority", value: taskSummary.highPriority, color: "text-orange-600 bg-orange-50" },
              ].map(({ label, value, color }) => (
                <div key={label} className={`rounded-lg p-3 ${color}`}>
                  <div className="text-xl font-bold">{value}</div>
                  <div className="text-xs font-medium mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* KPI Summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Target size={16} className="text-emerald-600" />
              KPI Ownership
            </h2>
            {kpiSummary.total === 0 ? (
              <p className="text-sm text-slate-400 italic">No KPIs assigned to this employee</p>
            ) : (
              <>
                <div className="grid grid-cols-4 gap-3 mb-4">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <div className="text-xl font-bold text-slate-800">{kpiSummary.total}</div>
                    <div className="text-xs text-slate-400">Total KPIs</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">{kpiSummary.green}</div>
                    <div className="text-xs text-slate-400">On Track</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="text-xl font-bold text-yellow-600">{kpiSummary.yellow}</div>
                    <div className="text-xs text-slate-400">At Risk</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-xl font-bold text-red-600">{kpiSummary.red}</div>
                    <div className="text-xs text-slate-400">Off Track</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {ownedKpis.slice(0, 4).map((kpi) => {
                    const completion = Math.round(Math.min((kpi.actual / kpi.target) * 100, 100));
                    const barColor = kpi.status === "green" ? "bg-green-500" : kpi.status === "yellow" ? "bg-yellow-400" : "bg-red-500";
                    return (
                      <div key={kpi.id}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-700 font-medium">{kpi.name}</span>
                          <span className="text-slate-400">{completion}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${completion}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Recent Activity (structured mock) */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
              <Clock size={16} className="text-slate-500" />
              Recent Activity
            </h2>
            <div className="space-y-3">
              {[
                { action: "KPI reviewed", detail: "Q1-2026 performance metrics updated", time: "2 days ago", icon: Target },
                { action: "Task completed", detail: "Monthly operations report submitted", time: "5 days ago", icon: CheckSquare },
                { action: "Department meeting", detail: `Attended ${department?.name || employee.departmentCode} sync`, time: "1 week ago", icon: Users },
                { action: "Profile updated", detail: "Work location and contact details updated", time: "2 weeks ago", icon: User },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0">
                  <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <activity.icon size={13} className="text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-700">{activity.action}</div>
                    <div className="text-xs text-slate-400">{activity.detail}</div>
                  </div>
                  <span className="text-xs text-slate-300">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
