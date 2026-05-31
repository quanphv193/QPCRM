"use client";

import Link from "next/link";
import { ChevronRight, Building2, Users } from "lucide-react";
import { DEPARTMENTS } from "@/lib/data/departments";
import { DIVISIONS } from "@/lib/data/divisions";
import { getDepartmentHeadcount, getBranchHeadcount } from "@/lib/helpers/orgHelpers";

interface TreeNodeProps {
  label: string;
  code?: string;
  href?: string;
  headcount?: number;
  children?: React.ReactNode;
  level?: number;
  variant?: "branch" | "division" | "department";
}

function TreeNode({ label, code, href, headcount, children, level = 0, variant = "department" }: TreeNodeProps) {
  const indent = level * 20;
  const bgColors = { branch: "bg-slate-800 text-white", division: "bg-blue-50 border-blue-200 text-blue-800", department: "bg-white border-slate-200 text-slate-700" };
  const isTop = variant === "branch";

  const content = (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${bgColors[variant]} ${href ? "hover:opacity-80 cursor-pointer" : ""}`}
      style={{ marginLeft: `${indent}px` }}
    >
      <Building2 size={13} className="flex-shrink-0 opacity-70" />
      <span className="flex-1">{label}</span>
      {code && !isTop && <span className="text-xs opacity-50">{code}</span>}
      {headcount !== undefined && (
        <span className={`flex items-center gap-1 text-xs ml-2 ${isTop ? "text-slate-300" : "text-slate-400"}`}>
          <Users size={11} />{headcount}
        </span>
      )}
      {href && <ChevronRight size={12} className="opacity-40" />}
    </div>
  );

  return (
    <div className="space-y-1.5">
      {href ? <Link href={href}>{content}</Link> : content}
      {children && <div className="space-y-1.5">{children}</div>}
    </div>
  );
}

export default function OrgHierarchy() {
  const hoDivisions = DIVISIONS.filter((d) => d.branchCode === "HO");
  const hoDepts = DEPARTMENTS.filter((d) => d.branchCode === "HO");
  const cs1Depts = DEPARTMENTS.filter((d) => d.branchCode === "CS1");
  const cs2Depts = DEPARTMENTS.filter((d) => d.branchCode === "CS2");

  return (
    <div className="space-y-3 text-sm">
      {/* Company root */}
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 text-white text-sm font-bold">
        <Building2 size={16} />
        <span>QPCRM International Hospital Chain</span>
        <span className="ml-auto flex items-center gap-1 text-slate-400 text-xs font-normal">
          <Users size={11} /> 270 Total
        </span>
      </div>

      {/* HO */}
      <TreeNode label="Head Office (HO)" code="HO" headcount={getBranchHeadcount("HO")} variant="branch" level={1}>
        {hoDivisions.map((div) => {
          const divDepts = hoDepts.filter((d) => d.divisionCode === div.code);
          return (
            <TreeNode key={div.code} label={div.name} code={div.code} headcount={divDepts.reduce((s, d) => s + getDepartmentHeadcount(d.code), 0)} variant="division" level={2}>
              {divDepts.map((dept) => (
                <TreeNode
                  key={dept.code}
                  label={dept.name}
                  code={dept.code}
                  headcount={getDepartmentHeadcount(dept.code)}
                  href={`/departments/${dept.code}`}
                  variant="department"
                  level={3}
                />
              ))}
            </TreeNode>
          );
        })}
      </TreeNode>

      {/* CS1 */}
      <TreeNode label="Clinic Site 1 (CS1)" code="CS1" headcount={getBranchHeadcount("CS1")} variant="branch" level={1}>
        {cs1Depts.map((dept) => (
          <TreeNode
            key={dept.code}
            label={dept.name}
            code={dept.code}
            headcount={getDepartmentHeadcount(dept.code)}
            href={`/departments/${dept.code}`}
            variant="department"
            level={2}
          />
        ))}
      </TreeNode>

      {/* CS2 */}
      <TreeNode label="Clinic Site 2 (CS2)" code="CS2" headcount={getBranchHeadcount("CS2")} variant="branch" level={1}>
        {cs2Depts.map((dept) => (
          <TreeNode
            key={dept.code}
            label={dept.name}
            code={dept.code}
            headcount={getDepartmentHeadcount(dept.code)}
            href={`/departments/${dept.code}`}
            variant="department"
            level={2}
          />
        ))}
      </TreeNode>
    </div>
  );
}
