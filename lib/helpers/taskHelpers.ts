import { TASKS } from '../data/tasks';
import type { Task } from '../types';

// ============================================================
// QPCRM Healthcare ERP — Task Helpers (Phase 3B)
// ============================================================

/**
 * Return all tasks belonging to a department.
 */
export function getTasksByDepartment(departmentCode: string): Task[] {
  return TASKS.filter((t) => t.departmentCode === departmentCode);
}

/**
 * Return all tasks belonging to a branch.
 */
export function getTasksByBranch(branchCode: string): Task[] {
  return TASKS.filter((t) => t.branchCode === branchCode);
}

/**
 * Return all tasks where the employee is the assignee.
 */
export function getTasksByAssignee(employeeCode: string): Task[] {
  return TASKS.filter((t) => t.assigneeEmployeeCode === employeeCode);
}

/**
 * Return all tasks with status 'overdue'.
 * Optionally pass a subset of tasks to filter against.
 */
export function getOverdueTasks(tasks: Task[] = TASKS): Task[] {
  return tasks.filter((t) => t.status === 'overdue');
}

/**
 * Return all tasks with priority 'high' or 'critical'.
 * Optionally pass a subset of tasks to filter against.
 */
export function getHighPriorityTasks(tasks: Task[] = TASKS): Task[] {
  return tasks.filter((t) => t.priority === 'high' || t.priority === 'critical');
}

/**
 * Summary of task counts for a given department.
 */
export function getDepartmentTaskSummary(departmentCode: string): {
  total: number;
  active: number;
  done: number;
  overdue: number;
  highPriority: number;
} {
  const dept = getTasksByDepartment(departmentCode);

  return {
    total: dept.length,
    active: dept.filter((t) => t.status === 'todo' || t.status === 'in-progress' || t.status === 'review').length,
    done: dept.filter((t) => t.status === 'done').length,
    overdue: dept.filter((t) => t.status === 'overdue').length,
    highPriority: dept.filter((t) => t.priority === 'high' || t.priority === 'critical').length,
  };
}

/**
 * Summary of task counts for a given employee.
 * - assigned:     tasks where the employee is the assignee
 * - created:      tasks where the employee is the creator
 * - reviewing:    tasks where the employee is the reviewer (non-null reviewerEmployeeCode)
 * - overdue:      assigned tasks that are overdue
 * - highPriority: assigned tasks with high or critical priority
 */
export function getEmployeeTaskSummary(employeeCode: string): {
  assigned: number;
  created: number;
  reviewing: number;
  overdue: number;
  highPriority: number;
} {
  const assigned = TASKS.filter((t) => t.assigneeEmployeeCode === employeeCode);
  const created = TASKS.filter((t) => t.creatorEmployeeCode === employeeCode);
  const reviewing = TASKS.filter((t) => t.reviewerEmployeeCode === employeeCode);

  return {
    assigned: assigned.length,
    created: created.length,
    reviewing: reviewing.length,
    overdue: assigned.filter((t) => t.status === 'overdue').length,
    highPriority: assigned.filter((t) => t.priority === 'high' || t.priority === 'critical').length,
  };
}
