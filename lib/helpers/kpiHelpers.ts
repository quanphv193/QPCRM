import { KPIS } from '../data/kpis';
import type { KPI } from '../types';

// ============================================================
// QPCRM Healthcare ERP — KPI Helpers (Phase 2)
// ============================================================

/**
 * Calculate the completion percentage for a single KPI.
 * Returns actual / target * 100, capped at 200 % to avoid runaway values.
 */
export function getKpiCompletionRate(kpi: KPI): number {
  if (kpi.target === 0) {
    // For KPIs where target is 0 (e.g. "zero incidents"), lower is better.
    // Return 100 if actual is also 0, else scale inversely.
    return kpi.actual === 0 ? 100 : Math.max(0, 100 - kpi.actual * 20);
  }
  return Math.min(200, (kpi.actual / kpi.target) * 100);
}

/**
 * Derive a traffic-light status from a completion percentage.
 *
 * Thresholds (for KPIs where higher completion = better):
 *   >= 95 % → green
 *   >= 80 % → yellow
 *   <  80 % → red
 *
 * Note: The stored KPI.status field is the authoritative value;
 * this helper is useful for computing derived/preview status.
 */
export function getKpiStatus(completionRate: number): 'green' | 'yellow' | 'red' {
  if (completionRate >= 95) return 'green';
  if (completionRate >= 80) return 'yellow';
  return 'red';
}

/**
 * Return all KPIs belonging to a department.
 */
export function getKPIsByDepartment(departmentCode: string): KPI[] {
  return KPIS.filter((k) => k.departmentCode === departmentCode);
}

/**
 * Return all KPIs belonging to a branch.
 */
export function getKPIsByBranch(branchCode: string): KPI[] {
  return KPIS.filter((k) => k.branchCode === branchCode);
}

/**
 * Return all KPIs owned by a specific employee.
 */
export function getKPIsByEmployee(employeeCode: string): KPI[] {
  return KPIS.filter((k) => k.ownerEmployeeCode === employeeCode);
}

/**
 * Aggregated KPI summary for a department.
 * averageCompletion is the mean completion rate across all department KPIs.
 */
export function getDepartmentKpiSummary(departmentCode: string): {
  total: number;
  green: number;
  yellow: number;
  red: number;
  averageCompletion: number;
} {
  const dept = getKPIsByDepartment(departmentCode);
  if (dept.length === 0) {
    return { total: 0, green: 0, yellow: 0, red: 0, averageCompletion: 0 };
  }

  const completionRates = dept.map(getKpiCompletionRate);
  const averageCompletion =
    completionRates.reduce((sum, r) => sum + r, 0) / completionRates.length;

  return {
    total: dept.length,
    green: dept.filter((k) => k.status === 'green').length,
    yellow: dept.filter((k) => k.status === 'yellow').length,
    red: dept.filter((k) => k.status === 'red').length,
    averageCompletion: Math.round(averageCompletion * 10) / 10,
  };
}

/**
 * Aggregated KPI summary for an employee (as KPI owner).
 */
export function getEmployeeKpiSummary(employeeCode: string): {
  total: number;
  green: number;
  yellow: number;
  red: number;
  averageCompletion: number;
} {
  const emp = getKPIsByEmployee(employeeCode);
  if (emp.length === 0) {
    return { total: 0, green: 0, yellow: 0, red: 0, averageCompletion: 0 };
  }

  const completionRates = emp.map(getKpiCompletionRate);
  const averageCompletion =
    completionRates.reduce((sum, r) => sum + r, 0) / completionRates.length;

  return {
    total: emp.length,
    green: emp.filter((k) => k.status === 'green').length,
    yellow: emp.filter((k) => k.status === 'yellow').length,
    red: emp.filter((k) => k.status === 'red').length,
    averageCompletion: Math.round(averageCompletion * 10) / 10,
  };
}
