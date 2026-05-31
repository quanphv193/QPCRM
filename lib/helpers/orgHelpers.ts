import { EMPLOYEES, EMPLOYEE_BY_CODE, EMPLOYEE_BY_ID } from "../data/employees";
import { DEPARTMENTS } from "../data/departments";
import { BRANCHES } from "../data/branches";
import type { Employee, Department, Branch } from "../types";

// ─── Employee queries ────────────────────────────────────────────────────────

export function getEmployees(): Employee[] {
  return EMPLOYEES;
}

export function getEmployeeById(id: string): Employee | undefined {
  return EMPLOYEE_BY_ID.get(id);
}

export function getEmployeeByCode(code: string): Employee | undefined {
  return EMPLOYEE_BY_CODE.get(code);
}

export function getEmployeesByBranch(branchCode: string): Employee[] {
  return EMPLOYEES.filter((e) => e.branchCode === branchCode);
}

export function getEmployeesByDepartment(departmentCode: string): Employee[] {
  return EMPLOYEES.filter((e) => e.departmentCode === departmentCode);
}

export function getEmployeesByDivision(divisionCode: string): Employee[] {
  return EMPLOYEES.filter((e) => e.divisionCode === divisionCode);
}

export function getDirectReports(employeeCode: string): Employee[] {
  return EMPLOYEES.filter((e) => e.managerEmployeeCode === employeeCode);
}

export function getManager(managerCode: string | undefined): Employee | undefined {
  if (!managerCode) return undefined;
  return getEmployeeByCode(managerCode);
}

export function getReportingChain(employeeCode: string): Employee[] {
  const chain: Employee[] = [];
  let current = getEmployeeByCode(employeeCode);
  const visited = new Set<string>();
  while (current?.managerEmployeeCode && !visited.has(current.managerEmployeeCode)) {
    visited.add(current.managerEmployeeCode);
    const manager = getEmployeeByCode(current.managerEmployeeCode);
    if (!manager) break;
    chain.push(manager);
    current = manager;
  }
  return chain;
}

export function searchEmployees(query: string): Employee[] {
  const q = query.toLowerCase();
  return EMPLOYEES.filter(
    (e) =>
      e.fullName.toLowerCase().includes(q) ||
      e.employeeCode.toLowerCase().includes(q) ||
      e.position.toLowerCase().includes(q) ||
      e.departmentCode.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q)
  );
}

// ─── Headcount calculations ──────────────────────────────────────────────────

export function getDepartmentHeadcount(departmentCode: string): number {
  return EMPLOYEES.filter((e) => e.departmentCode === departmentCode).length;
}

export function getBranchHeadcount(branchCode: string): number {
  return EMPLOYEES.filter((e) => e.branchCode === branchCode).length;
}

export function getDivisionHeadcount(divisionCode: string): number {
  return EMPLOYEES.filter((e) => e.divisionCode === divisionCode).length;
}

// ─── Department queries ──────────────────────────────────────────────────────

export function getDepartments(): Department[] {
  return DEPARTMENTS;
}

export function getDepartmentByCode(code: string): Department | undefined {
  return DEPARTMENTS.find((d) => d.code === code);
}

export function getDepartmentsByBranch(branchCode: string): Department[] {
  return DEPARTMENTS.filter((d) => d.branchCode === branchCode);
}

export function getDepartmentsByDivision(divisionCode: string): Department[] {
  return DEPARTMENTS.filter((d) => d.divisionCode === divisionCode);
}

export function getDepartmentManager(departmentCode: string): Employee | undefined {
  const dept = getDepartmentByCode(departmentCode);
  if (!dept?.managerEmployeeCode) return undefined;
  return getEmployeeByCode(dept.managerEmployeeCode);
}

// ─── Branch queries ──────────────────────────────────────────────────────────

export function getBranches(): Branch[] {
  return BRANCHES;
}

export function getBranchByCode(code: string): Branch | undefined {
  return BRANCHES.find((b) => b.code === code);
}

// ─── Avatar initials ─────────────────────────────────────────────────────────

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getAvatarColor(employeeCode: string): string {
  const colors = [
    "bg-blue-500", "bg-purple-500", "bg-green-600", "bg-rose-500",
    "bg-amber-500", "bg-teal-500", "bg-indigo-500", "bg-cyan-600",
    "bg-orange-500", "bg-pink-500",
  ];
  const idx = employeeCode.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;
  return colors[idx];
}
