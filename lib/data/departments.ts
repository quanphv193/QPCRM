import { Department } from '../types';

export const DEPARTMENTS: Department[] = [
  // ══════════════════════════════════════════════════════════
  // HEAD OFFICE
  // ══════════════════════════════════════════════════════════

  // ── DIV-EXEC ───────────────────────────────────────────────
  {
    code: 'DEPT-EXEC',
    name: 'Executive Office',
    divisionCode: 'DIV-EXEC',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-001', // CEO
    description: 'CEO office, C-suite and senior leadership functions',
    isActive: true,
  },

  // ── DIV-BM ─────────────────────────────────────────────────
  {
    code: 'DEPT-SALES',
    name: 'Sales Department',
    divisionCode: 'DIV-BM',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-023', // Sales Manager
    description: 'Sales, business development and client acquisition',
    isActive: true,
  },
  {
    code: 'DEPT-MKT',
    name: 'Marketing Department',
    divisionCode: 'DIV-BM',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-024', // Marketing Manager
    description: 'Marketing, branding and communications',
    isActive: true,
  },

  // ── DIV-HR ─────────────────────────────────────────────────
  {
    code: 'DEPT-HR',
    name: 'Human Resources',
    divisionCode: 'DIV-HR',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-053', // HR Manager
    description: 'Recruitment, performance management and employee relations',
    isActive: true,
  },
  {
    code: 'DEPT-ADMIN',
    name: 'Administration',
    divisionCode: 'DIV-HR',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-054', // Admin Manager
    description: 'Administrative services and office management',
    isActive: true,
  },

  // ── DIV-TECH ───────────────────────────────────────────────
  {
    code: 'DEPT-TECH',
    name: 'Technology Department',
    divisionCode: 'DIV-TECH',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-083', // Tech Manager
    description: 'Software engineering and product development',
    isActive: true,
  },
  {
    code: 'DEPT-IT',
    name: 'IT Department',
    divisionCode: 'DIV-TECH',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-084', // IT Manager
    description: 'IT infrastructure, networks and support',
    isActive: true,
  },

  // ── DIV-OPS ────────────────────────────────────────────────
  {
    code: 'DEPT-OPS',
    name: 'Operations Department',
    divisionCode: 'DIV-OPS',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-113', // Ops Manager
    description: 'Central operations management and process improvement',
    isActive: true,
  },
  {
    code: 'DEPT-QA',
    name: 'Quality Assurance',
    divisionCode: 'DIV-OPS',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-114', // QA Manager
    description: 'Quality assurance, audits and standards compliance',
    isActive: true,
  },

  // ── DIV-FIN ────────────────────────────────────────────────
  {
    code: 'DEPT-FIN',
    name: 'Finance Department',
    divisionCode: 'DIV-FIN',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-143', // Finance Manager
    description: 'Financial planning, analysis and reporting',
    isActive: true,
  },
  {
    code: 'DEPT-ACCT',
    name: 'Accounting',
    divisionCode: 'DIV-FIN',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-144', // Accounting Manager
    description: 'General ledger, payroll and accounts payable/receivable',
    isActive: true,
  },

  // ── DIV-GOV ────────────────────────────────────────────────
  {
    code: 'DEPT-LEGAL',
    name: 'Legal Department',
    divisionCode: 'DIV-GOV',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-173', // Legal Manager
    description: 'Corporate legal, contracts and regulatory affairs',
    isActive: true,
  },
  {
    code: 'DEPT-COMP',
    name: 'Compliance & Quality Governance',
    divisionCode: 'DIV-GOV',
    branchCode: 'HO',
    managerEmployeeCode: 'EMP-HO-174', // Compliance Manager
    description: 'Healthcare compliance, accreditation and quality governance',
    isActive: true,
  },

  // ══════════════════════════════════════════════════════════
  // CLINIC SITE 1
  // ══════════════════════════════════════════════════════════
  {
    code: 'DEPT-CS1-OPS',
    name: 'Branch Operations',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-002', // CS1 Ops Manager
    description: 'Branch-level operations management',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-MED',
    name: 'Medical Team',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-006', // Head of Medical
    description: 'Physicians and medical staff',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-NURS',
    name: 'Nursing Team',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-016', // Head Nurse
    description: 'Registered nurses and nursing care',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-FRONT',
    name: 'Patient Service / Front Office',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-026', // Front Office Manager
    description: 'Patient registration, scheduling and reception',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-BILL',
    name: 'Billing',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-031', // Billing Supervisor
    description: 'Patient billing, insurance claims and collections',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-PHARM',
    name: 'Pharmacy / Inventory',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-034', // Pharmacist
    description: 'Pharmacy operations and medical inventory',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-STER',
    name: 'Sterilization / Infection Control',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-037', // Sterilization Supervisor
    description: 'Sterilization processes and infection control protocols',
    isActive: true,
  },
  {
    code: 'DEPT-CS1-FAC',
    name: 'Facility Support',
    divisionCode: 'DIV-CS1',
    branchCode: 'CS1',
    managerEmployeeCode: 'EMP-CS1-039', // Facility Supervisor
    description: 'Facility maintenance and general support services',
    isActive: true,
  },

  // ══════════════════════════════════════════════════════════
  // CLINIC SITE 2
  // ══════════════════════════════════════════════════════════
  {
    code: 'DEPT-CS2-OPS',
    name: 'Branch Operations',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-002', // CS2 Ops Manager
    description: 'Branch-level operations management',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-MED',
    name: 'Medical Team',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-005', // Head of Medical
    description: 'Physicians and medical staff',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-NURS',
    name: 'Nursing Team',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-012', // Head Nurse
    description: 'Registered nurses and nursing care',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-FRONT',
    name: 'Patient Service / Front Office',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-019', // Front Office Manager
    description: 'Patient registration, scheduling and reception',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-BILL',
    name: 'Billing',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-023', // Billing Supervisor
    description: 'Patient billing, insurance claims and collections',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-PHARM',
    name: 'Pharmacy / Inventory',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-025', // Pharmacist
    description: 'Pharmacy operations and medical inventory',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-STER',
    name: 'Sterilization / Infection Control',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-027', // Sterilization Supervisor
    description: 'Sterilization processes and infection control protocols',
    isActive: true,
  },
  {
    code: 'DEPT-CS2-FAC',
    name: 'Facility Support',
    divisionCode: 'DIV-CS2',
    branchCode: 'CS2',
    managerEmployeeCode: 'EMP-CS2-029', // Facility Supervisor
    description: 'Facility maintenance and general support services',
    isActive: true,
  },
];

export const getDepartmentByCode = (code: string): Department | undefined =>
  DEPARTMENTS.find((d) => d.code === code);

export const getDepartmentsByDivision = (divisionCode: string): Department[] =>
  DEPARTMENTS.filter((d) => d.divisionCode === divisionCode);

export const getDepartmentsByBranch = (branchCode: string): Department[] =>
  DEPARTMENTS.filter((d) => d.branchCode === branchCode);
