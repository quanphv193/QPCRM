"use client";

import { useState } from "react";
import { Building2, Filter, Network } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/ui/StatCard";
import DepartmentCard from "@/components/departments/DepartmentCard";
import OrgHierarchy from "@/components/departments/OrgHierarchy";
import { getDepartments, getDepartmentsByBranch, getBranchHeadcount } from "@/lib/helpers/orgHelpers";
import { DIVISIONS } from "@/lib/data/divisions";
import { EMPLOYEES } from "@/lib/data/employees";

export default function DepartmentsPage() {
  const [filterBranch, setFilterBranch] = useState("all");
  const [activeTab, setActiveTab] = useState<"cards" | "hierarchy">("cards");

  const allDepts = getDepartments();
  const hoDepts = getDepartmentsByBranch("HO");
  const cs1Depts = getDepartmentsByBranch("CS1");
  const cs2Depts = getDepartmentsByBranch("CS2");

  const hoHead = getBranchHeadcount("HO");
  const cs1Head = getBranchHeadcount("CS1");
  const cs2Head = getBranchHeadcount("CS2");

  const filtered = filterBranch === "all" ? allDepts : getDepartmentsByBranch(filterBranch);

  // Group HO departments by division
  const hoDivisions = DIVISIONS.filter((d) => d.branchCode === "HO");
  const filteredHoDepts = filtered.filter((d) => d.branchCode === "HO");
  const filteredCs1Depts = filtered.filter((d) => d.branchCode === "CS1");
  const filteredCs2Depts = filtered.filter((d) => d.branchCode === "CS2");

  return (
    <div>
      <PageHeader
        title="Departments"
        subtitle={`${allDepts.length} departments across ${EMPLOYEES.length} employees`}
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { code: "HO", name: "Head Office", depts: hoDepts.length, head: hoHead, color: "border-blue-500" },
          { code: "CS1", name: "Clinic Site 1", depts: cs1Depts.length, head: cs1Head, color: "border-purple-500" },
          { code: "CS2", name: "Clinic Site 2", depts: cs2Depts.length, head: cs2Head, color: "border-orange-500" },
        ].map(({ code, name, depts, head, color }) => (
          <div key={code} className={`bg-white border-l-4 ${color} border border-slate-200 rounded-xl p-5`}>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-bold text-slate-900">{code}</div>
                <div className="text-sm text-slate-500">{name}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-slate-800">{head}</div>
                <div className="text-xs text-slate-400">employees</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-400">{depts} departments</div>
          </div>
        ))}
      </div>

      {/* Tab + Filter bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5 flex flex-wrap gap-3 items-center">
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("cards")}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === "cards" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Cards
          </button>
          <button
            onClick={() => setActiveTab("hierarchy")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === "hierarchy" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            <Network size={14} />
            Hierarchy
          </button>
        </div>

        {activeTab === "cards" && (
          <>
            <Filter size={16} className="text-slate-400 ml-2" />
            <select
              value={filterBranch}
              onChange={(e) => setFilterBranch(e.target.value)}
              className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Branches</option>
              <option value="HO">Head Office (HO)</option>
              <option value="CS1">Clinic Site 1</option>
              <option value="CS2">Clinic Site 2</option>
            </select>
            <span className="text-sm text-slate-400 ml-auto">{filtered.length} departments</span>
          </>
        )}
      </div>

      {activeTab === "hierarchy" ? (
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2 mb-5">
            <Network size={18} className="text-blue-600" />
            Organization Hierarchy
          </h2>
          <OrgHierarchy />
        </div>
      ) : (
        <div className="space-y-8">
          {/* HO Departments — grouped by division */}
          {(filterBranch === "all" || filterBranch === "HO") && filteredHoDepts.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px flex-1 bg-slate-200" />
                <h2 className="font-bold text-slate-700 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Building2 size={15} />
                  Head Office (HO)
                </h2>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              {hoDivisions.map((div) => {
                const divDepts = filteredHoDepts.filter((d) => d.divisionCode === div.code);
                if (divDepts.length === 0) return null;
                return (
                  <div key={div.code} className="mb-6">
                    <h3 className="text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 mb-3 inline-block">
                      {div.name}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {divDepts.map((dept) => <DepartmentCard key={dept.code} department={dept} />)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* CS1 Departments */}
          {(filterBranch === "all" || filterBranch === "CS1") && filteredCs1Depts.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px flex-1 bg-slate-200" />
                <h2 className="font-bold text-slate-700 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Building2 size={15} />
                  Clinic Site 1 (CS1)
                </h2>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredCs1Depts.map((dept) => <DepartmentCard key={dept.code} department={dept} />)}
              </div>
            </div>
          )}

          {/* CS2 Departments */}
          {(filterBranch === "all" || filterBranch === "CS2") && filteredCs2Depts.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px flex-1 bg-slate-200" />
                <h2 className="font-bold text-slate-700 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Building2 size={15} />
                  Clinic Site 2 (CS2)
                </h2>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredCs2Depts.map((dept) => <DepartmentCard key={dept.code} department={dept} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
