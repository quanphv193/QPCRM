import { EMPLOYEES } from "../data/employees";

const EXPECTED_HEADCOUNT = {
  HO: 200,
  CS1: 40,
  CS2: 30,
  TOTAL: 270,
} as const;

export interface ValidationResult {
  check: string;
  expected: number;
  actual: number;
  result: "PASS" | "FAIL";
  notes?: string;
}

export function validateOrganizationHeadcount(): ValidationResult[] {
  const results: ValidationResult[] = [];
  const allCodes = EMPLOYEES.map((e) => e.employeeCode);
  const codeSet = new Set(allCodes);

  const hoCount = EMPLOYEES.filter((e) => e.branchCode === "HO").length;
  const cs1Count = EMPLOYEES.filter((e) => e.branchCode === "CS1").length;
  const cs2Count = EMPLOYEES.filter((e) => e.branchCode === "CS2").length;
  const total = EMPLOYEES.length;

  results.push({ check: "HO Headcount", expected: EXPECTED_HEADCOUNT.HO, actual: hoCount, result: hoCount === EXPECTED_HEADCOUNT.HO ? "PASS" : "FAIL" });
  results.push({ check: "CS1 Headcount", expected: EXPECTED_HEADCOUNT.CS1, actual: cs1Count, result: cs1Count === EXPECTED_HEADCOUNT.CS1 ? "PASS" : "FAIL" });
  results.push({ check: "CS2 Headcount", expected: EXPECTED_HEADCOUNT.CS2, actual: cs2Count, result: cs2Count === EXPECTED_HEADCOUNT.CS2 ? "PASS" : "FAIL" });
  results.push({ check: "Total Headcount", expected: EXPECTED_HEADCOUNT.TOTAL, actual: total, result: total === EXPECTED_HEADCOUNT.TOTAL ? "PASS" : "FAIL" });

  const dupCount = allCodes.length - codeSet.size;
  results.push({ check: "Duplicate employeeCode", expected: 0, actual: dupCount, result: dupCount === 0 ? "PASS" : "FAIL", notes: dupCount > 0 ? "Duplicates found" : undefined });

  const missingBranch = EMPLOYEES.filter((e) => !e.branchCode).length;
  results.push({ check: "Missing branchCode", expected: 0, actual: missingBranch, result: missingBranch === 0 ? "PASS" : "FAIL" });

  const missingDept = EMPLOYEES.filter((e) => !e.departmentCode).length;
  results.push({ check: "Missing departmentCode", expected: 0, actual: missingDept, result: missingDept === 0 ? "PASS" : "FAIL" });

  const missingPosition = EMPLOYEES.filter((e) => !e.position).length;
  results.push({ check: "Missing position/title", expected: 0, actual: missingPosition, result: missingPosition === 0 ? "PASS" : "FAIL" });

  const invalidManagers = EMPLOYEES.filter((e) => {
    if (!e.managerEmployeeCode) return false;
    return !codeSet.has(e.managerEmployeeCode);
  }).length;
  results.push({ check: "Invalid managerEmployeeCode", expected: 0, actual: invalidManagers, result: invalidManagers === 0 ? "PASS" : "FAIL" });

  return results;
}

export function runValidation(): void {
  const results = validateOrganizationHeadcount();
  console.log("\n=== Organization Data Validation ===");
  results.forEach((r) => {
    const icon = r.result === "PASS" ? "✓" : "✗";
    console.log(`${icon} ${r.check}: expected=${r.expected}, actual=${r.actual} → ${r.result}${r.notes ? ` (${r.notes})` : ""}`);
  });
  const allPass = results.every((r) => r.result === "PASS");
  console.log(`\nOverall: ${allPass ? "ALL PASS" : "SOME FAILURES"}\n`);
}
