# Phase 4 — HR Detail + Departments Module

## Implementation Summary

Phase 4 adds Employee Detail pages, Department listing/detail pages, and an Organization Hierarchy view to the existing QPCRM Healthcare ERP.

---

## Routes Added

| Route | Type | Description |
|---|---|---|
| `/hr/[id]` | SSG (270 pages) | Employee detail page |
| `/departments` | Static | Department listing with hierarchy |
| `/departments/[id]` | SSG (29 pages) | Department detail page |

Total new static pages: 299 (270 employee + 29 department)

---

## Files Created

### Types
- `lib/types/index.ts` — Branch, Division, Department, Employee, KPI, Task, MockUser interfaces

### Data Layer
- `lib/data/branches.ts` — 3 branches (HO, CS1, CS2)
- `lib/data/divisions.ts` — 9 divisions (7 HO + DIV-CS1 + DIV-CS2)
- `lib/data/departments.ts` — 29 departments (13 HO + 8 CS1 + 8 CS2)
- `lib/data/employees.ts` — **270 employees** (HO=200, CS1=40, CS2=30)
- `lib/data/kpis.ts` — 40 KPIs across all departments
- `lib/data/tasks.ts` — 60 tasks across all branches
- `lib/data/mockUsers.ts` — 8 mock users for Phase 3B simulation

### Helpers
- `lib/helpers/orgHelpers.ts` — Employee/department/branch queries + reporting chain
- `lib/helpers/orgValidation.ts` — Headcount validation engine
- `lib/helpers/permissionHelpers.ts` — Phase 3B RBAC helpers
- `lib/helpers/taskHelpers.ts` — Task queries and summaries
- `lib/helpers/kpiHelpers.ts` — KPI queries and summaries

### Components
- `components/layout/Sidebar.tsx` — Navigation sidebar
- `components/layout/MainLayout.tsx` — App shell
- `components/ui/Badge.tsx` + `StatusBadge` — Status indicators
- `components/ui/StatCard.tsx` — Metric cards
- `components/ui/PageHeader.tsx` — Page headers
- `components/hr/EmployeeCard.tsx` — Employee card (grid)
- `components/hr/EmployeeSlideout.tsx` — Employee detail slideout
- `components/departments/DepartmentCard.tsx` — Department summary card
- `components/departments/OrgHierarchy.tsx` — Tree hierarchy view
- `components/kpi/KpiCard.tsx` — KPI progress card
- `components/tasks/TaskCard.tsx` — Task card

### Pages
- `app/(main)/dashboard/page.tsx` — Dashboard with org summary
- `app/(main)/kpi/page.tsx` — KPI tracker with filters
- `app/(main)/tasks/page.tsx` — Task manager with Phase 3B role simulator
- `app/(main)/hr/page.tsx` — Employee grid with search/filter/slideout
- `app/(main)/hr/[id]/page.tsx` — **Phase 4: Employee detail**
- `app/(main)/departments/page.tsx` — **Phase 4: Department listing**
- `app/(main)/departments/[id]/page.tsx` — **Phase 4: Department detail**

---

## Phase 4 Feature Details

### Employee Detail Page (`/hr/[id]`)
- Profile header: avatar, name, code, position, branch, level, status
- Contact/work info: email, phone, location, start date, employment type
- Organization context: branch, division, department, role
- Reporting line: manager card + direct reports grid + chain-to-CEO breadcrumb
- Task summary: assigned / created / reviewing / overdue / high-priority counts (from Phase 3B data)
- KPI ownership: total/green/yellow/red + progress bars (from Phase 2 data)
- Recent activity: structured log (last 4 activities)
- Navigation: "Back to People & HR" + clickable manager/report cards

### Departments Page (`/departments`)
- Cards grouped by: HO Divisions → Departments, CS1 teams, CS2 teams
- Branch filter
- Organization hierarchy tab (tree view)
- Each card shows: headcount (calculated), active tasks, overdue tasks, KPI count, KPI health bar

### Department Detail Page (`/departments/[id]`)
- Department header: name, code, division, branch, manager
- 5-metric banner: employees, active tasks, overdue, KPI count, avg KPI %
- Employee list: all team members with link to /hr/[id]
- Task summary panel
- KPI summary panel with progress bars
- Organization context panel

### Organization Hierarchy View
- Tree from Company → HO → Divisions → Departments → CS1/CS2 → Teams
- Clickable nodes link to /departments/[id]
- Shows headcount at each level

---

## Data Source Compliance

All Phase 4 UI reads from the existing dataset. No fake headcounts are hard-coded.

- Headcount: `getDepartmentHeadcount()`, `getBranchHeadcount()` — computed from EMPLOYEES
- Task counts: `getDepartmentTaskSummary()`, `getEmployeeTaskSummary()` — from TASKS
- KPI counts: `getDepartmentKpiSummary()`, `getEmployeeKpiSummary()` — from KPIS
- Reporting line: `getReportingChain()`, `getDirectReports()` — from `managerEmployeeCode` field

---

## Permission System (Phase 3B Reuse)

Phase 4 provides these RBAC helpers:
- `canViewEmployeeProfile(user, employee)` — role-scoped visibility
- `canViewDepartment(user, dept)` — division/branch scoping
- `getVisibleEmployeesForUser(user, employees)` — filtered list
- `getVisibleDepartmentsForUser(user, depts)` — filtered list
- `getVisibleTasksForUser(user, tasks)` — used in Tasks page role simulator

The Tasks page includes a mock user role selector demonstrating Phase 3B visibility logic.
