"use client";

import { useState } from "react";
import { Users, Search, Filter, SlidersHorizontal } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/ui/StatCard";
import EmployeeCard from "@/components/hr/EmployeeCard";
import EmployeeSlideout from "@/components/hr/EmployeeSlideout";
import { getEmployees, getEmployeesByBranch, searchEmployees } from "@/lib/helpers/orgHelpers";
import { getDepartments } from "@/lib/helpers/orgHelpers";
import type { Employee } from "@/lib/types";

export default function HRPage() {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBranch, setFilterBranch] = useState("all");
  const [filterDept, setFilterDept] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterLevel, setFilterLevel] = useState("all");

  const allEmployees = getEmployees();
  const departments = getDepartments();
  const hoCount = getEmployeesByBranch("HO").length;
  const cs1Count = getEmployeesByBranch("CS1").length;
  const cs2Count = getEmployeesByBranch("CS2").length;

  const activeCount = allEmployees.filter((e) => e.employmentStatus === "Active").length;
  const onLeaveCount = allEmployees.filter((e) => e.employmentStatus === "On Leave").length;

  const baseEmployees = searchQuery ? searchEmployees(searchQuery) : allEmployees;

  const filteredEmployees = baseEmployees.filter((e) => {
    if (filterBranch !== "all" && e.branchCode !== filterBranch) return false;
    if (filterDept !== "all" && e.departmentCode !== filterDept) return false;
    if (filterStatus !== "all" && e.employmentStatus !== filterStatus) return false;
    if (filterLevel !== "all" && e.level !== filterLevel) return false;
    return true;
  });

  const visibleDepts = filterBranch === "all"
    ? departments
    : departments.filter((d) => d.branchCode === filterBranch);

  return (
    <div>
      <PageHeader
        title="People & HR"
        subtitle={`${allEmployees.length} employees across HO, CS1, and CS2`}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <StatCard label="Total Employees" value={allEmployees.length} icon={Users} iconColor="text-blue-600" />
        <StatCard label="HO" value={hoCount} sub="Head Office" iconColor="text-blue-500" />
        <StatCard label="CS1" value={cs1Count} sub="Clinic Site 1" iconColor="text-purple-500" />
        <StatCard label="CS2" value={cs2Count} sub="Clinic Site 2" iconColor="text-orange-500" />
        <StatCard label="Active" value={activeCount} sub={`${onLeaveCount} on leave`} iconColor="text-green-600" />
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search employees by name, code, position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Filter size={16} className="text-slate-400 ml-1" />
          <select value={filterBranch} onChange={(e) => { setFilterBranch(e.target.value); setFilterDept("all"); }}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Branches</option>
            <option value="HO">Head Office</option>
            <option value="CS1">Clinic Site 1</option>
            <option value="CS2">Clinic Site 2</option>
          </select>
          <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Departments</option>
            {visibleDepts.map((d) => <option key={d.code} value={d.code}>{d.name}</option>)}
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Levels</option>
            <option value="C-Level">C-Level</option>
            <option value="Director">Director</option>
            <option value="Manager">Manager</option>
            <option value="Leader">Leader</option>
            <option value="Specialist">Specialist</option>
            <option value="Staff">Staff</option>
          </select>
          <span className="text-sm text-slate-400 ml-auto flex items-center gap-1">
            <SlidersHorizontal size={14} /> {filteredEmployees.length} of {allEmployees.length}
          </span>
        </div>
      </div>

      {/* Employee grid */}
      {filteredEmployees.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Users size={48} className="mx-auto mb-3 opacity-30" />
          <p>No employees match your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onClick={setSelectedEmployee}
            />
          ))}
        </div>
      )}

      {/* Employee slideout */}
      <EmployeeSlideout
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </div>
  );
}
