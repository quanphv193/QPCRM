import type { SalaryBand, CompensationRecord, EmployeeLevel } from '../types';
import { EMPLOYEES } from './employees';
import { KPIS } from './kpis';

// ─── Salary bands (VND millions/month) ────────────────────────────────────────
// Based on Vietnamese healthcare market benchmarks, 2026

export const SALARY_BANDS: SalaryBand[] = [
  // HO bands
  { level: 'C-Level',    branchCode: 'HO', baseSalaryMin: 60,  baseSalaryMax: 120, bonusPoolPct: 40 },
  { level: 'Director',   branchCode: 'HO', baseSalaryMin: 30,  baseSalaryMax: 55,  bonusPoolPct: 30 },
  { level: 'Manager',    branchCode: 'HO', baseSalaryMin: 18,  baseSalaryMax: 30,  bonusPoolPct: 20 },
  { level: 'Leader',     branchCode: 'HO', baseSalaryMin: 13,  baseSalaryMax: 20,  bonusPoolPct: 15 },
  { level: 'Specialist', branchCode: 'HO', baseSalaryMin: 10,  baseSalaryMax: 15,  bonusPoolPct: 10 },
  { level: 'Staff',      branchCode: 'HO', baseSalaryMin: 7,   baseSalaryMax: 11,  bonusPoolPct: 5  },
  // CS1 bands
  { level: 'Director',   branchCode: 'CS1', baseSalaryMin: 35,  baseSalaryMax: 60,  bonusPoolPct: 35 },
  { level: 'Manager',    branchCode: 'CS1', baseSalaryMin: 20,  baseSalaryMax: 35,  bonusPoolPct: 25 },
  { level: 'Leader',     branchCode: 'CS1', baseSalaryMin: 18,  baseSalaryMax: 28,  bonusPoolPct: 20 },
  { level: 'Specialist', branchCode: 'CS1', baseSalaryMin: 15,  baseSalaryMax: 35,  bonusPoolPct: 18 }, // Doctors
  { level: 'Staff',      branchCode: 'CS1', baseSalaryMin: 8,   baseSalaryMax: 14,  bonusPoolPct: 8  },
  // CS2 bands (slightly lower, newer branch)
  { level: 'Director',   branchCode: 'CS2', baseSalaryMin: 32,  baseSalaryMax: 55,  bonusPoolPct: 33 },
  { level: 'Manager',    branchCode: 'CS2', baseSalaryMin: 18,  baseSalaryMax: 32,  bonusPoolPct: 23 },
  { level: 'Leader',     branchCode: 'CS2', baseSalaryMin: 16,  baseSalaryMax: 25,  bonusPoolPct: 18 },
  { level: 'Specialist', branchCode: 'CS2', baseSalaryMin: 14,  baseSalaryMax: 32,  bonusPoolPct: 16 },
  { level: 'Staff',      branchCode: 'CS2', baseSalaryMin: 7,   baseSalaryMax: 13,  bonusPoolPct: 7  },
];

// ─── Allowance bands (VND millions/month) ─────────────────────────────────────
const ALLOWANCE_BY_LEVEL: Record<EmployeeLevel, number> = {
  'C-Level':   8,
  'Director':  5,
  'Manager':   3,
  'Leader':    2,
  'Specialist': 1.5,
  'Staff':     1,
};

// ─── Deterministic pseudo-random based on employee code ───────────────────────
function pseudoRand(seed: string, min: number, max: number): number {
  const hash = seed.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
  const t = (hash % 1000) / 1000;
  return +(min + t * (max - min)).toFixed(2);
}

function getSalaryBand(level: EmployeeLevel, branchCode: 'HO' | 'CS1' | 'CS2'): SalaryBand | undefined {
  return SALARY_BANDS.find(b => b.level === level && b.branchCode === branchCode)
    ?? SALARY_BANDS.find(b => b.level === level && b.branchCode === 'HO');
}

// ─── KPI score per employee (0–100) ───────────────────────────────────────────
function getEmployeeKpiScore(employeeCode: string): number {
  const owned = KPIS.filter(k => k.ownerEmployeeCode === employeeCode);
  if (owned.length === 0) return 75; // default mid score if no KPI
  const avg = owned.reduce((sum, k) => {
    const pct = k.target === 0 ? 100 : Math.min((k.actual / k.target) * 100, 120);
    return sum + pct;
  }, 0) / owned.length;
  return Math.min(Math.round(avg), 100);
}

// ─── Generate all compensation records lazily ─────────────────────────────────
let _cache: CompensationRecord[] | null = null;

export function getCompensationRecords(): CompensationRecord[] {
  if (_cache) return _cache;

  _cache = EMPLOYEES.map(emp => {
    const band = getSalaryBand(emp.level, emp.branchCode);
    const base = band
      ? pseudoRand(emp.employeeCode + 'base', band.baseSalaryMin, band.baseSalaryMax)
      : 10;
    const allowance = ALLOWANCE_BY_LEVEL[emp.level] ?? 1;
    const kpiScore = getEmployeeKpiScore(emp.employeeCode);

    // Bonus tier based on kpiScore
    let bonusTier: CompensationRecord['bonusTier'];
    let bonusMultiplier: number;
    if (kpiScore < 70)       { bonusTier = 'none';        bonusMultiplier = 0;    }
    else if (kpiScore < 85)  { bonusTier = 'partial';     bonusMultiplier = 0.5;  }
    else if (kpiScore < 95)  { bonusTier = 'standard';    bonusMultiplier = 1.0;  }
    else                     { bonusTier = 'accelerator'; bonusMultiplier = 1.3;  }

    const bonusPoolPct = band?.bonusPoolPct ?? 10;
    const bonus = +(base * (bonusPoolPct / 100) * bonusMultiplier).toFixed(2);
    const total = +(base + bonus + allowance).toFixed(2);

    let performanceStatus: CompensationRecord['performanceStatus'];
    if (kpiScore < 60)       performanceStatus = 'at-risk';
    else if (kpiScore < 75)  performanceStatus = 'developing';
    else if (kpiScore < 88)  performanceStatus = 'meets';
    else if (kpiScore < 96)  performanceStatus = 'exceeds';
    else                     performanceStatus = 'outstanding';

    return {
      employeeCode: emp.employeeCode,
      baseSalary: base,
      bonus,
      allowance,
      totalCompensation: total,
      bonusTier,
      kpiScore,
      performanceStatus,
    };
  });

  return _cache;
}

// ─── Pre-built lookup ────────────────────────────────────────────────────────
export function getCompensationByCode(employeeCode: string): CompensationRecord | undefined {
  return getCompensationRecords().find(r => r.employeeCode === employeeCode);
}
