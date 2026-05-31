"use client";

import Link from "next/link";
import { X, Mail, Phone, MapPin, Calendar, User, Building2, ExternalLink, ChevronRight } from "lucide-react";
import Badge, { StatusBadge } from "@/components/ui/Badge";
import { getInitials, getAvatarColor, getManager, getDirectReports } from "@/lib/helpers/orgHelpers";
import type { Employee } from "@/lib/types";

interface EmployeeSlideoutProps {
  employee: Employee | null;
  onClose: () => void;
}

function InfoRow({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2 py-2 border-b border-slate-100 last:border-0">
      {Icon && <Icon size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />}
      <div className="flex-1 min-w-0">
        <div className="text-xs text-slate-400">{label}</div>
        <div className="text-sm text-slate-700 font-medium">{value}</div>
      </div>
    </div>
  );
}

export default function EmployeeSlideout({ employee, onClose }: EmployeeSlideoutProps) {
  if (!employee) return null;

  const initials = getInitials(employee.fullName);
  const avatarColor = getAvatarColor(employee.employeeCode);
  const manager = getManager(employee.managerEmployeeCode);
  const directReports = getDirectReports(employee.employeeCode);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-50 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-semibold text-slate-800">Employee Profile</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors">
            <X size={18} className="text-slate-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Profile header */}
          <div className="px-5 py-5 border-b border-slate-100">
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0 ${avatarColor}`}>
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 text-base">{employee.fullName}</h3>
                <p className="text-sm text-slate-500">{employee.position}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <Badge variant="blue">{employee.branchCode}</Badge>
                  <StatusBadge status={employee.employmentStatus} />
                </div>
              </div>
            </div>
          </div>

          {/* Info sections */}
          <div className="px-5 py-4 space-y-5">
            {/* Basic info */}
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Basic Info</div>
              <InfoRow label="Employee Code" value={employee.employeeCode} icon={User} />
              <InfoRow label="Email" value={employee.email} icon={Mail} />
              <InfoRow label="Phone" value={employee.phone || ""} icon={Phone} />
              <InfoRow label="Work Location" value={employee.workLocation} icon={MapPin} />
              <InfoRow label="Start Date" value={employee.startDate} icon={Calendar} />
              <InfoRow label="Employment Type" value={employee.employmentType} />
              <InfoRow label="Level" value={employee.level} />
            </div>

            {/* Organization */}
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Organization</div>
              <InfoRow label="Branch" value={employee.branchCode} icon={Building2} />
              <InfoRow label="Division" value={employee.divisionCode.replace("DIV-", "")} />
              <InfoRow label="Department" value={employee.departmentCode.replace(/^DEPT(-\w+)?-/, "").replace(/-/g, " ")} />
              <InfoRow label="Role" value={employee.role} />
            </div>

            {/* Reporting */}
            <div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Reporting Line</div>
              {manager ? (
                <div className="flex items-center gap-2 py-2 border-b border-slate-100">
                  <User size={14} className="text-slate-400 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-xs text-slate-400">Reports to</div>
                    <div className="text-sm font-medium text-slate-700">{manager.fullName}</div>
                    <div className="text-xs text-slate-400">{manager.position}</div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-400 italic">Top of hierarchy</div>
              )}
              <div className="py-2">
                <div className="text-xs text-slate-400">Direct Reports</div>
                <div className="text-sm font-medium text-slate-700">{directReports.length} employees</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-200 bg-slate-50">
          <Link
            href={`/hr/${employee.id}`}
            className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            View Full Profile <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </>
  );
}
