// ============================================================
// QPCRM Healthcare ERP — Core TypeScript Types
// ============================================================

// ─── Branch ──────────────────────────────────────────────────
export interface Branch {
  code: 'HO' | 'CS1' | 'CS2';
  name: string;
  shortName: string;
  location: string;
  type: 'head-office' | 'clinic';
  isActive: boolean;
}

// ─── Division ────────────────────────────────────────────────
export interface Division {
  code: string;
  name: string;
  shortName: string;
  branchCode: 'HO' | 'CS1' | 'CS2';
  headEmployeeCode?: string; // C-level or branch director
  description: string;
  isActive: boolean;
}

// ─── Department ──────────────────────────────────────────────
export interface Department {
  code: string;
  name: string;
  divisionCode: string;
  branchCode: 'HO' | 'CS1' | 'CS2';
  managerEmployeeCode: string;
  description: string;
  isActive: boolean;
}

// ─── Employee Role & Level ────────────────────────────────────
export type EmployeeRole =
  | 'admin'
  | 'ceo'
  | 'cfo'
  | 'coo'
  | 'director'
  | 'branch-manager'
  | 'manager'
  | 'leader'
  | 'specialist'
  | 'staff';

export type EmployeeLevel =
  | 'C-Level'
  | 'Director'
  | 'Manager'
  | 'Leader'
  | 'Specialist'
  | 'Staff';

// ─── Employee ────────────────────────────────────────────────
export interface Employee {
  id: string;
  employeeCode: string; // EMP-HO-001, EMP-CS1-001, etc.
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  position: string;
  title: string;
  level: EmployeeLevel;
  branchCode: 'HO' | 'CS1' | 'CS2';
  divisionCode: string;
  departmentCode: string;
  teamCode?: string;
  managerEmployeeCode?: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract';
  employmentStatus: 'Active' | 'On Leave' | 'Inactive';
  startDate: string; // ISO date string YYYY-MM-DD
  workLocation: string;
  role: EmployeeRole;
  avatar?: string;
}

// ─── KPI ─────────────────────────────────────────────────────
export interface KPI {
  id: string;
  code: string;
  name: string;
  description: string;
  ownerEmployeeCode: string;
  departmentCode: string;
  branchCode: 'HO' | 'CS1' | 'CS2';
  target: number;
  actual: number;
  unit: string;
  period: string; // e.g. Q1-2026
  status: 'green' | 'yellow' | 'red';
  category: string;
}

// ─── Task ─────────────────────────────────────────────────────
export interface Task {
  id: string;
  code: string;
  title: string;
  description: string;
  assigneeEmployeeCode: string;
  creatorEmployeeCode: string;
  reviewerEmployeeCode?: string;
  departmentCode: string;
  branchCode: 'HO' | 'CS1' | 'CS2';
  status: 'todo' | 'in-progress' | 'review' | 'done' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate: string;
  createdAt: string;
  tags: string[];
  isVisible: boolean;
}

// ─── Mock User (Phase 3B permission simulation) ───────────────
export interface MockUser {
  id: string;
  employeeCode: string;
  name: string;
  role: EmployeeRole;
  branchCode: 'HO' | 'CS1' | 'CS2';
  divisionCode?: string;
  departmentCode?: string;
  teamCode?: string;
  permissions: string[];
}

// ─── Utility types ────────────────────────────────────────────
export type BranchCode = 'HO' | 'CS1' | 'CS2';

export type KPIStatus = 'green' | 'yellow' | 'red';

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done' | 'overdue';

export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';
