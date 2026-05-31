import { Division } from '../types';

export const DIVISIONS: Division[] = [
  // ── Head Office divisions ───────────────────────────────────
  {
    code: 'DIV-EXEC',
    name: 'Executive',
    shortName: 'EXEC',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-001', // CEO
    description: 'CEO, C-Suite and Senior Leadership',
    isActive: true,
  },
  {
    code: 'DIV-BM',
    name: 'Business & Marketing Division',
    shortName: 'BM',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-004', // CMO
    description: 'Sales, Marketing and Business Development',
    isActive: true,
  },
  {
    code: 'DIV-HR',
    name: 'HR & Administration Division',
    shortName: 'HR',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-005', // CHRO
    description: 'Human Resources and Administration',
    isActive: true,
  },
  {
    code: 'DIV-TECH',
    name: 'Technology & Engineering Division',
    shortName: 'TECH',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-006', // CTO
    description: 'Technology, Engineering and IT Infrastructure',
    isActive: true,
  },
  {
    code: 'DIV-OPS',
    name: 'Operations Division',
    shortName: 'OPS',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-003', // COO
    description: 'Operations and Quality Assurance',
    isActive: true,
  },
  {
    code: 'DIV-FIN',
    name: 'Finance Division',
    shortName: 'FIN',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-002', // CFO
    description: 'Finance and Accounting',
    isActive: true,
  },
  {
    code: 'DIV-GOV',
    name: 'Legal & Governance Division',
    shortName: 'GOV',
    branchCode: 'HO',
    headEmployeeCode: 'EMP-HO-007', // General Counsel
    description: 'Legal Affairs and Compliance Governance',
    isActive: true,
  },
  // ── Branch divisions ────────────────────────────────────────
  {
    code: 'DIV-CS1',
    name: 'CS1 Branch',
    shortName: 'CS1',
    branchCode: 'CS1',
    headEmployeeCode: 'EMP-CS1-001', // CS1 Branch Director
    description: 'All teams at Clinic Site 1 – Ho Chi Minh City',
    isActive: true,
  },
  {
    code: 'DIV-CS2',
    name: 'CS2 Branch',
    shortName: 'CS2',
    branchCode: 'CS2',
    headEmployeeCode: 'EMP-CS2-001', // CS2 Branch Director
    description: 'All teams at Clinic Site 2 – Da Nang',
    isActive: true,
  },
];

export const getDivisionByCode = (code: string): Division | undefined =>
  DIVISIONS.find((d) => d.code === code);

export const getDivisionsByBranch = (branchCode: string): Division[] =>
  DIVISIONS.filter((d) => d.branchCode === branchCode);
