import type { MockUser } from '../types';

// ============================================================
// QPCRM Healthcare ERP — Mock Users (Phase 3B)
// 8 users representing key roles for permission simulation
// ============================================================

export const MOCK_USERS: MockUser[] = [
  // ─── 1. System Admin ─────────────────────────────────────────
  {
    id: 'user-000',
    employeeCode: 'EMP-HO-000',
    name: 'System Administrator',
    role: 'admin',
    branchCode: 'HO',
    divisionCode: 'DIV-TECH',
    departmentCode: 'DEPT-IT',
    permissions: [
      'view:all',
      'edit:all',
      'delete:all',
      'manage:users',
      'manage:permissions',
      'manage:system',
      'view:employees',
      'edit:employees',
      'view:departments',
      'view:kpis',
      'edit:kpis',
      'view:tasks',
      'edit:tasks',
      'approve:tasks',
      'view:reports',
      'export:data',
    ],
  },

  // ─── 2. CEO ───────────────────────────────────────────────────
  {
    id: 'user-001',
    employeeCode: 'EMP-HO-001',
    name: 'Nguyen Van An',
    role: 'ceo',
    branchCode: 'HO',
    divisionCode: 'DIV-EXEC',
    departmentCode: 'DEPT-EXEC',
    permissions: [
      'view:all',
      'view:employees',
      'view:departments',
      'view:kpis',
      'view:tasks',
      'approve:tasks',
      'view:reports',
      'export:data',
      'view:strategic',
      'manage:directors',
    ],
  },

  // ─── 3. COO ───────────────────────────────────────────────────
  {
    id: 'user-003',
    employeeCode: 'EMP-HO-003',
    name: 'COO',
    role: 'coo',
    branchCode: 'HO',
    divisionCode: 'DIV-EXEC',
    departmentCode: 'DEPT-EXEC',
    permissions: [
      'view:all',
      'view:employees',
      'edit:employees:operations',
      'view:departments',
      'view:kpis',
      'edit:kpis:operations',
      'view:tasks',
      'edit:tasks:operations',
      'approve:tasks',
      'view:reports',
      'export:data:operations',
      'view:branches',
    ],
  },

  // ─── 4. Technology Director ───────────────────────────────────
  {
    id: 'user-081',
    employeeCode: 'EMP-HO-081',
    name: 'Technology Director',
    role: 'director',
    branchCode: 'HO',
    divisionCode: 'DIV-TECH',
    departmentCode: 'DEPT-TECH',
    permissions: [
      'view:employees:tech',
      'edit:employees:tech',
      'view:departments:tech',
      'view:kpis:tech',
      'edit:kpis:tech',
      'view:tasks:tech',
      'edit:tasks:tech',
      'approve:tasks:tech',
      'view:reports:tech',
      'export:data:tech',
      'manage:it-systems',
      'view:employees',
      'view:kpis',
      'view:tasks',
    ],
  },

  // ─── 5. HR Manager ────────────────────────────────────────────
  {
    id: 'user-053',
    employeeCode: 'EMP-HO-053',
    name: 'HR Manager',
    role: 'manager',
    branchCode: 'HO',
    divisionCode: 'DIV-HR',
    departmentCode: 'DEPT-HR',
    permissions: [
      'view:employees',
      'edit:employees:hr',
      'view:departments:hr',
      'view:kpis:hr',
      'edit:kpis:hr',
      'view:tasks:hr',
      'edit:tasks:hr',
      'approve:tasks:hr',
      'view:reports:hr',
      'view:employees:basic',
    ],
  },

  // ─── 6. CS1 Branch Director ───────────────────────────────────
  {
    id: 'user-cs1-001',
    employeeCode: 'EMP-CS1-001',
    name: 'CS1 Branch Director',
    role: 'branch-manager',
    branchCode: 'CS1',
    divisionCode: 'DIV-CS1',
    departmentCode: 'DEPT-CS1-OPS',
    permissions: [
      'view:employees:CS1',
      'edit:employees:CS1',
      'view:departments:CS1',
      'view:kpis:CS1',
      'edit:kpis:CS1',
      'view:tasks:CS1',
      'edit:tasks:CS1',
      'approve:tasks:CS1',
      'view:reports:CS1',
      'export:data:CS1',
      'manage:branch:CS1',
    ],
  },

  // ─── 7. CS1 Medical Team Leader ───────────────────────────────
  {
    id: 'user-cs1-006',
    employeeCode: 'EMP-CS1-006',
    name: 'CS1 Head of Medical',
    role: 'leader',
    branchCode: 'CS1',
    divisionCode: 'DIV-CS1',
    departmentCode: 'DEPT-CS1-MED',
    teamCode: 'TEAM-CS1-MED-01',
    permissions: [
      'view:employees:DEPT-CS1-MED',
      'view:departments:CS1',
      'view:kpis:DEPT-CS1-MED',
      'edit:kpis:DEPT-CS1-MED',
      'view:tasks:DEPT-CS1-MED',
      'edit:tasks:DEPT-CS1-MED',
      'approve:tasks:DEPT-CS1-MED',
      'view:reports:DEPT-CS1-MED',
    ],
  },

  // ─── 8. CS2 Nurse (Staff) ─────────────────────────────────────
  {
    id: 'user-cs2-015',
    employeeCode: 'EMP-CS2-015',
    name: 'CS2 Nurse',
    role: 'staff',
    branchCode: 'CS2',
    divisionCode: 'DIV-CS2',
    departmentCode: 'DEPT-CS2-NURS',
    teamCode: 'TEAM-CS2-NURS-01',
    permissions: [
      'view:tasks:own',
      'edit:tasks:own',
      'view:kpis:DEPT-CS2-NURS',
      'view:employees:own',
      'view:departments:DEPT-CS2-NURS',
    ],
  },
];

// Currently active mock user — change to simulate different roles
export let CURRENT_MOCK_USER: MockUser = MOCK_USERS[0];

// Helper to switch the active mock user by employeeCode
export function setCurrentMockUser(employeeCode: string): void {
  const found = MOCK_USERS.find((u) => u.employeeCode === employeeCode);
  if (found) {
    CURRENT_MOCK_USER = found;
  }
}
