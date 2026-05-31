import type { MockUser, Employee, Department, Task, KPI } from '../types';

// ============================================================
// QPCRM Healthcare ERP — Permission Helpers (Phase 3B)
// Role-based visibility and access control utilities
// ============================================================

// ─── Internal helpers ────────────────────────────────────────

function isAdminOrCEO(user: MockUser): boolean {
  return user.role === 'admin' || user.role === 'ceo';
}

function isExecutive(user: MockUser): boolean {
  return ['admin', 'ceo', 'cfo', 'coo'].includes(user.role);
}

// ─── Employee visibility ─────────────────────────────────────

/**
 * Can the user view the full profile of a given employee?
 * - admin/CEO: yes for everyone
 * - coo/cfo: yes for everyone (cross-branch executive oversight)
 * - director: same branch OR same division
 * - branch-manager: same branch
 * - manager: same department
 * - leader: same team
 * - specialist/staff: own profile only + basic info of teammates
 */
export function canViewEmployeeProfile(user: MockUser, employee: Employee): boolean {
  // Always can see own profile
  if (user.employeeCode === employee.employeeCode) return true;

  if (isAdminOrCEO(user)) return true;

  if (user.role === 'coo' || user.role === 'cfo') return true;

  if (user.role === 'director') {
    return (
      user.branchCode === employee.branchCode ||
      user.divisionCode === employee.divisionCode
    );
  }

  if (user.role === 'branch-manager') {
    return user.branchCode === employee.branchCode;
  }

  if (user.role === 'manager') {
    return (
      user.branchCode === employee.branchCode &&
      user.departmentCode === employee.departmentCode
    );
  }

  if (user.role === 'leader') {
    return (
      user.branchCode === employee.branchCode &&
      user.departmentCode === employee.departmentCode &&
      (user.teamCode === employee.teamCode || !employee.teamCode)
    );
  }

  // specialist / staff: own profile only
  return false;
}

/**
 * Can the user manage (edit/approve actions for) a given employee?
 */
export function canManageEmployee(user: MockUser, employee: Employee): boolean {
  if (user.employeeCode === employee.employeeCode) return false; // can't manage yourself

  if (isAdminOrCEO(user)) return true;

  if (user.role === 'coo' || user.role === 'cfo') return true;

  if (user.role === 'director') {
    return (
      user.branchCode === employee.branchCode ||
      user.divisionCode === employee.divisionCode
    );
  }

  if (user.role === 'branch-manager') {
    return user.branchCode === employee.branchCode;
  }

  if (user.role === 'manager') {
    return (
      user.branchCode === employee.branchCode &&
      user.departmentCode === employee.departmentCode
    );
  }

  if (user.role === 'leader') {
    return (
      user.branchCode === employee.branchCode &&
      user.departmentCode === employee.departmentCode &&
      user.teamCode === employee.teamCode
    );
  }

  return false;
}

// ─── Department visibility ───────────────────────────────────

/**
 * Can the user view a department?
 */
export function canViewDepartment(user: MockUser, dept: Department): boolean {
  if (isAdminOrCEO(user)) return true;

  if (user.role === 'coo' || user.role === 'cfo') return true;

  if (user.role === 'director') {
    return (
      user.branchCode === dept.branchCode ||
      user.divisionCode === dept.divisionCode
    );
  }

  if (user.role === 'branch-manager') {
    return user.branchCode === dept.branchCode;
  }

  if (user.role === 'manager') {
    return (
      user.branchCode === dept.branchCode &&
      user.departmentCode === dept.code
    );
  }

  if (user.role === 'leader' || user.role === 'specialist' || user.role === 'staff') {
    return (
      user.branchCode === dept.branchCode &&
      user.departmentCode === dept.code
    );
  }

  return false;
}

/**
 * Get all departments visible to the user.
 */
export function getVisibleDepartmentsForUser(
  user: MockUser,
  departments: Department[],
): Department[] {
  return departments.filter((dept) => canViewDepartment(user, dept));
}

// ─── Employee list visibility ────────────────────────────────

/**
 * Get all employees visible to the user.
 */
export function getVisibleEmployeesForUser(
  user: MockUser,
  employees: Employee[],
): Employee[] {
  return employees.filter((emp) => canViewEmployeeProfile(user, emp));
}

// ─── Task visibility ─────────────────────────────────────────

/**
 * Can the user view a specific task?
 */
export function canViewTask(user: MockUser, task: Task): boolean {
  // A task is always visible to its assignee or creator
  if (
    user.employeeCode === task.assigneeEmployeeCode ||
    user.employeeCode === task.creatorEmployeeCode ||
    user.employeeCode === task.reviewerEmployeeCode
  ) {
    return true;
  }

  if (isAdminOrCEO(user)) return true;

  if (user.role === 'coo' || user.role === 'cfo') return true;

  if (user.role === 'director') {
    return (
      user.branchCode === task.branchCode ||
      user.departmentCode === task.departmentCode
    );
  }

  if (user.role === 'branch-manager') {
    return user.branchCode === task.branchCode;
  }

  if (user.role === 'manager') {
    return (
      user.branchCode === task.branchCode &&
      user.departmentCode === task.departmentCode
    );
  }

  if (user.role === 'leader') {
    return (
      user.branchCode === task.branchCode &&
      user.departmentCode === task.departmentCode
    );
  }

  // specialist/staff: only own tasks (already handled above)
  return false;
}

/**
 * Get all tasks visible to the user.
 */
export function getVisibleTasksForUser(user: MockUser, tasks: Task[]): Task[] {
  return tasks.filter((task) => canViewTask(user, task));
}

// ─── Task approval ────────────────────────────────────────────

/**
 * Can the user approve / reject tasks in general?
 */
export function canApproveTasks(user: MockUser): boolean {
  return ['admin', 'ceo', 'cfo', 'coo', 'director', 'branch-manager', 'manager', 'leader'].includes(
    user.role,
  );
}

// ─── KPI visibility ──────────────────────────────────────────

/**
 * Can the user view KPIs, optionally scoped to a branch?
 * @param user        - the mock user
 * @param branchCode  - optional branch filter (undefined = asking about all KPIs)
 */
export function canViewKPIs(user: MockUser, branchCode?: string): boolean {
  if (isAdminOrCEO(user)) return true;

  if (user.role === 'coo' || user.role === 'cfo') return true;

  if (!branchCode) {
    // Asking about cross-branch KPIs — only executive+ can see all
    return isExecutive(user);
  }

  if (user.role === 'director') {
    return user.branchCode === branchCode || !branchCode;
  }

  if (user.role === 'branch-manager') {
    return user.branchCode === branchCode;
  }

  // manager, leader, specialist, staff can see KPIs in their own branch
  return user.branchCode === branchCode;
}

/**
 * Can the user view a specific KPI record?
 */
export function canViewKPI(user: MockUser, kpi: KPI): boolean {
  if (isAdminOrCEO(user)) return true;

  if (user.role === 'coo' || user.role === 'cfo') return true;

  if (user.employeeCode === kpi.ownerEmployeeCode) return true;

  if (user.role === 'director') {
    return (
      user.branchCode === kpi.branchCode ||
      user.departmentCode === kpi.departmentCode
    );
  }

  if (user.role === 'branch-manager') {
    return user.branchCode === kpi.branchCode;
  }

  if (user.role === 'manager') {
    return (
      user.branchCode === kpi.branchCode &&
      user.departmentCode === kpi.departmentCode
    );
  }

  if (user.role === 'leader' || user.role === 'specialist' || user.role === 'staff') {
    return (
      user.branchCode === kpi.branchCode &&
      user.departmentCode === kpi.departmentCode
    );
  }

  return false;
}

/**
 * Get all KPIs visible to the user.
 */
export function getVisibleKPIsForUser(user: MockUser, kpis: KPI[]): KPI[] {
  return kpis.filter((kpi) => canViewKPI(user, kpi));
}
