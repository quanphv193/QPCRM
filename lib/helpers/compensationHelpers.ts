import { getCompensationRecords, getCompensationByCode } from '../data/compensation';
import { EMPLOYEES, EMPLOYEE_BY_CODE } from '../data/employees';
import type { BonusSimulatorInput, BonusSimulatorResult, CompensationRecord } from '../types';

// ─── Summary helpers ──────────────────────────────────────────────────────────

export function getCompensationSummary() {
  const records = getCompensationRecords();
  const total = records.length;
  const totalBase = records.reduce((s, r) => s + r.baseSalary, 0);
  const totalBonus = records.reduce((s, r) => s + r.bonus, 0);
  const totalComp = records.reduce((s, r) => s + r.totalCompensation, 0);
  const avgComp = total > 0 ? totalComp / total : 0;

  const bonusEligible = records.filter(r => r.bonusTier !== 'none').length;
  const highPerformers = records.filter(r => r.performanceStatus === 'exceeds' || r.performanceStatus === 'outstanding').length;
  const atRisk = records.filter(r => r.performanceStatus === 'at-risk').length;

  return {
    totalEmployees: total,
    totalMonthlyPayroll: +totalBase.toFixed(1),
    totalBonusPool: +totalBonus.toFixed(1),
    totalCompensation: +totalComp.toFixed(1),
    averageCompensation: +avgComp.toFixed(2),
    bonusEligibleCount: bonusEligible,
    highPerformerCount: highPerformers,
    atRiskCount: atRisk,
  };
}

export function getCompensationByBranch() {
  const records = getCompensationRecords();
  const branches = ['HO', 'CS1', 'CS2'] as const;

  return branches.map(code => {
    const branchEmps = EMPLOYEES.filter(e => e.branchCode === code);
    const branchRecs = records.filter(r => {
      const emp = EMPLOYEE_BY_CODE.get(r.employeeCode);
      return emp?.branchCode === code;
    });

    const totalBase = branchRecs.reduce((s, r) => s + r.baseSalary, 0);
    const totalBonus = branchRecs.reduce((s, r) => s + r.bonus, 0);
    const totalComp = branchRecs.reduce((s, r) => s + r.totalCompensation, 0);
    const avgComp = branchRecs.length > 0 ? totalComp / branchRecs.length : 0;
    const avgKpi = branchRecs.length > 0
      ? branchRecs.reduce((s, r) => s + r.kpiScore, 0) / branchRecs.length
      : 0;

    return {
      branchCode: code,
      headcount: branchEmps.length,
      totalBase: +totalBase.toFixed(1),
      totalBonus: +totalBonus.toFixed(1),
      totalCompensation: +totalComp.toFixed(1),
      averageCompensation: +avgComp.toFixed(2),
      averageKpiScore: +avgKpi.toFixed(1),
    };
  });
}

export function getCompensationByDepartment(topN = 15) {
  const records = getCompensationRecords();
  const deptMap = new Map<string, { base: number; bonus: number; total: number; count: number; kpiSum: number }>();

  records.forEach(r => {
    const emp = EMPLOYEE_BY_CODE.get(r.employeeCode);
    if (!emp) return;
    const key = emp.departmentCode;
    const entry = deptMap.get(key) ?? { base: 0, bonus: 0, total: 0, count: 0, kpiSum: 0 };
    entry.base += r.baseSalary;
    entry.bonus += r.bonus;
    entry.total += r.totalCompensation;
    entry.count += 1;
    entry.kpiSum += r.kpiScore;
    deptMap.set(key, entry);
  });

  return [...deptMap.entries()]
    .map(([dept, d]) => ({
      departmentCode: dept,
      headcount: d.count,
      totalBase: +d.base.toFixed(1),
      totalBonus: +d.bonus.toFixed(1),
      totalCompensation: +d.total.toFixed(1),
      averageCompensation: +(d.total / d.count).toFixed(2),
      averageKpiScore: +(d.kpiSum / d.count).toFixed(1),
    }))
    .sort((a, b) => b.totalCompensation - a.totalCompensation)
    .slice(0, topN);
}

export function getEmployeeCompensation(employeeCode: string): CompensationRecord | undefined {
  return getCompensationByCode(employeeCode);
}

// ─── Distribution breakdown (for donut / bar chart) ──────────────────────────

export function getCompensationDistribution() {
  const records = getCompensationRecords();
  const totalBase = records.reduce((s, r) => s + r.baseSalary, 0);
  const totalBonus = records.reduce((s, r) => s + r.bonus, 0);
  const totalAllowance = records.reduce((s, r) => s + r.allowance, 0);

  // Split bonus pool into healthcare-specific categories (proportional split)
  const doctorBonus   = totalBonus * 0.30;
  const salesBonus    = totalBonus * 0.18;
  const branchBonus   = totalBonus * 0.25;
  const patientBonus  = totalBonus * 0.15;
  const otherBonus    = totalBonus * 0.12;

  return [
    { label: 'Base Salary',               value: +totalBase.toFixed(1),        color: '#3b82f6', pct: 0 },
    { label: 'Doctor Revenue Bonus',      value: +doctorBonus.toFixed(1),      color: '#22c55e', pct: 0 },
    { label: 'Branch Performance Bonus',  value: +branchBonus.toFixed(1),      color: '#f59e0b', pct: 0 },
    { label: 'Sales Commission',          value: +salesBonus.toFixed(1),       color: '#8b5cf6', pct: 0 },
    { label: 'Patient Satisfaction Bonus',value: +patientBonus.toFixed(1),     color: '#06b6d4', pct: 0 },
    { label: 'Allowances & Other',        value: +(totalAllowance + otherBonus).toFixed(1), color: '#94a3b8', pct: 0 },
  ].map(item => {
    const grandTotal = totalBase + totalBonus + totalAllowance;
    return { ...item, pct: grandTotal > 0 ? +((item.value / grandTotal) * 100).toFixed(1) : 0 };
  });
}

// ─── Incentive calculator ─────────────────────────────────────────────────────

export function calculateTargetCompletion(target: number, actual: number): number {
  if (target <= 0) return 0;
  return Math.min(+(( actual / target) * 100).toFixed(1), 200);
}

export function calculateBonusTier(completionRate: number): BonusSimulatorResult['bonusTier'] {
  if (completionRate < 70)  return 'none';
  if (completionRate < 90)  return 'partial';
  if (completionRate < 100) return 'standard';
  return 'accelerator';
}

export function calculateEstimatedBonus(params: BonusSimulatorInput): BonusSimulatorResult {
  const revenueCompletion = calculateTargetCompletion(params.revenueTarget, params.revenueActual);

  // Weighted composite score
  const composite =
    revenueCompletion       * 0.35 +
    params.kpiCompletionPct * 0.30 +
    params.conversionRate   * 0.20 +
    (params.patientSatisfactionScore / 10) * 100 * 0.15;

  const tier = calculateBonusTier(composite);

  const BASE_BONUS_MAP: Record<BonusSimulatorInput['roleType'], number> = {
    'Doctor':              50,
    'Branch Manager':      45,
    'Sales':               40,
    'Operations Manager':  35,
    'Marketing':           30,
    'Patient Care':        25,
    'Finance':             22,
    'HR':                  20,
    'Technology':          28,
    'Legal':               24,
  };
  const baseBonus = BASE_BONUS_MAP[params.roleType] ?? 25;

  let bonusMultiplier = 0;
  if (tier === 'partial')     bonusMultiplier = 0.4 + (composite - 70) / 100;
  if (tier === 'standard')    bonusMultiplier = 0.85 + (composite - 90) / 100;
  if (tier === 'accelerator') bonusMultiplier = 1.0 + (composite - 100) * 0.015;

  const customRate = params.bonusRatePct > 0 ? params.bonusRatePct / 100 : bonusMultiplier;
  const estimatedBonus = +(baseBonus * customRate).toFixed(2);

  let performanceStatus: BonusSimulatorResult['performanceStatus'];
  if (composite < 60)        performanceStatus = 'at-risk';
  else if (composite < 75)   performanceStatus = 'developing';
  else if (composite < 88)   performanceStatus = 'meets';
  else if (composite < 96)   performanceStatus = 'exceeds';
  else                       performanceStatus = 'outstanding';

  let riskWarning: string | undefined;
  if (composite < 70) riskWarning = 'Below 70% threshold — no bonus awarded. PIP may be required.';
  else if (composite < 80) riskWarning = 'Below 80% — partial bonus only. Review KPI plan.';

  const recommendations: Record<string, string> = {
    'none':        'Focus on KPI recovery and task completion to qualify next period.',
    'partial':     'Improve conversion rate and patient satisfaction to reach standard tier.',
    'standard':    'On track — maintain performance to secure full bonus.',
    'accelerator': 'Excellent! Consider recognition program and retention package.',
  };

  return {
    targetCompletionPct: +composite.toFixed(1),
    estimatedBonus,
    bonusTier: tier,
    performanceStatus,
    riskWarning,
    recommendation: recommendations[tier],
  };
}

export function getCompensationRiskStatus(params: BonusSimulatorInput): string {
  const result = calculateEstimatedBonus(params);
  return result.riskWarning ?? 'No risk detected — performance within acceptable range.';
}

// ─── Sidebar performance widget ───────────────────────────────────────────────

export function getSidebarPerformanceSummary() {
  const records = getCompensationRecords();
  const avgKpi = records.length > 0
    ? records.reduce((s, r) => s + r.kpiScore, 0) / records.length
    : 0;
  return {
    overallPerformancePct: +avgKpi.toFixed(0),
  };
}
