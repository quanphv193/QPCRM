"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import Badge, { StatusBadge } from "@/components/ui/Badge";
import { getInitials, getAvatarColor } from "@/lib/helpers/orgHelpers";
import type { Employee } from "@/lib/types";

interface EmployeeCardProps {
  employee: Employee;
  onClick?: (employee: Employee) => void;
}

export default function EmployeeCard({ employee, onClick }: EmployeeCardProps) {
  const initials = getInitials(employee.fullName);
  const avatarColor = getAvatarColor(employee.employeeCode);

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all duration-200 cursor-pointer group"
      onClick={() => onClick?.(employee)}
    >
      <div className="flex items-start gap-3">
        <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${avatarColor}`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-900 text-sm leading-tight truncate">{employee.fullName}</h3>
              <p className="text-xs text-slate-500 mt-0.5 truncate">{employee.position}</p>
            </div>
            <StatusBadge status={employee.employmentStatus} />
          </div>

          <div className="flex flex-wrap gap-1.5 mt-2">
            <Badge variant="blue">{employee.branchCode}</Badge>
            <Badge variant="gray">{employee.departmentCode.replace(/^DEPT-/, "").replace(/-/g, " ")}</Badge>
          </div>

          <div className="mt-3 space-y-1">
            {employee.email && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Mail size={11} />
                <span className="truncate">{employee.email}</span>
              </div>
            )}
            {employee.workLocation && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin size={11} />
                <span className="truncate">{employee.workLocation}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs text-slate-400">{employee.employeeCode}</span>
        <Link
          href={`/hr/${employee.id}`}
          className="text-xs text-blue-600 font-medium flex items-center gap-1 hover:text-blue-800 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => e.stopPropagation()}
        >
          View Profile <ExternalLink size={11} />
        </Link>
      </div>
    </div>
  );
}
