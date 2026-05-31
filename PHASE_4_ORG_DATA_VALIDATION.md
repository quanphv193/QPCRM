# Phase 4 — Organization Data Validation

## Dataset Source Map

| Dataset | File | Used For | Can Reuse? | Notes |
|---|---|---|---|---|
| Employees | `lib/data/employees.ts` | HR, org chart, permissions, reporting | Yes | 270 employees, factory-generated |
| Departments | `lib/data/departments.ts` | Department page, scope, headcount | Yes | 29 departments with manager codes |
| Divisions | `lib/data/divisions.ts` | Org hierarchy, department grouping | Yes | 9 divisions (7 HO + 2 branch) |
| Branches | `lib/data/branches.ts` | HO/CS1/CS2 structure | Yes | 3 branches |
| Roles/Permissions | `lib/data/mockUsers.ts` + `lib/helpers/permissionHelpers.ts` | Phase 3B visibility | Yes | 8 mock users |
| Tasks | `lib/data/tasks.ts` | Task summary, employee profile | Yes | 60 tasks from Phase 3B |
| KPIs | `lib/data/kpis.ts` | KPI summary, department profile | Yes | 40 KPIs from Phase 2 |

---

## Headcount Validation

| Check | Expected | Actual | Result | Notes |
|---|---:|---:|---|---|
| HO Headcount | 200 | 200 | **PASS** | 7 divisions × 20-30 employees each |
| CS1 Headcount | 40 | 40 | **PASS** | 8 departments: 5+10+10+5+3+3+2+2 |
| CS2 Headcount | 30 | 30 | **PASS** | 8 departments: 4+7+7+4+2+2+2+2 |
| Total Headcount | 270 | 270 | **PASS** | 200+40+30 |
| Duplicate employeeCode | 0 | 0 | **PASS** | All codes unique |
| Missing branchCode | 0 | 0 | **PASS** | All employees have HO/CS1/CS2 |
| Missing departmentCode | 0 | 0 | **PASS** | All employees assigned to a dept |
| Missing position/title | 0 | 0 | **PASS** | All employees have position |
| Invalid managerEmployeeCode | 0 | 0 | **PASS** | All manager refs verified |

---

## HO Distribution Detail

| Division | Dept(s) | Employee Range | Count |
|---|---|---|---|
| DIV-EXEC | DEPT-EXEC | HO-001 to HO-020 | 20 |
| DIV-BM | DEPT-SALES, DEPT-MKT | HO-021 to HO-050 | 30 |
| DIV-HR | DEPT-HR, DEPT-ADMIN | HO-051 to HO-080 | 30 |
| DIV-TECH | DEPT-TECH, DEPT-IT | HO-081 to HO-110 | 30 |
| DIV-OPS | DEPT-OPS, DEPT-QA | HO-111 to HO-140 | 30 |
| DIV-FIN | DEPT-FIN, DEPT-ACCT | HO-141 to HO-170 | 30 |
| DIV-GOV | DEPT-LEGAL, DEPT-COMP | HO-171 to HO-200 | 30 |
| **HO Total** | | | **200** |

## CS1 Distribution Detail

| Department | Code | Count |
|---|---|---|
| Branch Operations | DEPT-CS1-OPS | 5 |
| Medical Team | DEPT-CS1-MED | 10 |
| Nursing Team | DEPT-CS1-NURS | 10 |
| Patient Service / Front Office | DEPT-CS1-FRONT | 5 |
| Billing | DEPT-CS1-BILL | 3 |
| Pharmacy / Inventory | DEPT-CS1-PHARM | 3 |
| Sterilization / Infection Control | DEPT-CS1-STER | 2 |
| Facility Support | DEPT-CS1-FAC | 2 |
| **CS1 Total** | | **40** |

## CS2 Distribution Detail

| Department | Code | Count |
|---|---|---|
| Branch Operations | DEPT-CS2-OPS | 4 |
| Medical Team | DEPT-CS2-MED | 7 |
| Nursing Team | DEPT-CS2-NURS | 7 |
| Patient Service / Front Office | DEPT-CS2-FRONT | 4 |
| Billing | DEPT-CS2-BILL | 2 |
| Pharmacy / Inventory | DEPT-CS2-PHARM | 2 |
| Sterilization / Infection Control | DEPT-CS2-STER | 2 |
| Facility Support | DEPT-CS2-FAC | 2 |
| **CS2 Total** | | **30** |

---

## Dataset Reuse Verification

| Area | Dataset Used | New Fake Data Created? | Result |
|---|---|---|---|
| Employee Detail | Existing employee dataset (EMPLOYEES) | No | **PASS** |
| Department Cards | DEPARTMENTS + EMPLOYEES (computed headcount) | No | **PASS** |
| Headcount | Derived via `getDepartmentHeadcount()` / `getBranchHeadcount()` | No | **PASS** |
| Reporting Line | Derived from `managerEmployeeCode` in EMPLOYEES | No | **PASS** |
| Task Summary | Derived from Phase 3B TASKS | No | **PASS** |
| KPI Summary | Derived from Phase 2 KPIS | No | **PASS** |
| Org Hierarchy | Built from DIVISIONS + DEPARTMENTS + EMPLOYEES (computed) | No | **PASS** |

---

## Key Employee Codes (Critical References)

| Code | Role | Used In |
|---|---|---|
| EMP-HO-001 | CEO | DEPT-EXEC manager, top of reporting chain |
| EMP-HO-002 | CFO | Finance division head |
| EMP-HO-003 | COO | Operations division head, CS1/CS2 branch director manager |
| EMP-HO-004 | CMO | BM division head |
| EMP-HO-005 | CHRO | HR division head |
| EMP-HO-006 | CTO | Tech division head |
| EMP-HO-007 | General Counsel | Legal/Gov division head |
| EMP-CS1-001 | CS1 Branch Director | All CS1 department managers report here |
| EMP-CS2-001 | CS2 Branch Director | All CS2 department managers report here |
