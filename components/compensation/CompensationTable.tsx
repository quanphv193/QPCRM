"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ChevronUp, ChevronDown } from "lucide-react";

type Row = {
  employeeCode: string;
  employeeId: string;
  fullName: string;
  position: string;
  branchCode: string;
  departmentCode: string;
  baseSalary: number;
  bonus: number;
  totalCompensation: number;
  bonusTier: "none" | "partial" | "standard" | "accelerator";
  kpiScore: number;
  performanceStatus: "at-risk" | "developing" | "meets" | "exceeds" | "outstanding";
};

type SortKey = "totalCompensation" | "kpiScore" | "baseSalary";

const TIER_BADGE: Record<Row["bonusTier"], string> = {
  none:        "bg-slate-100 text-slate-500",
  partial:     "bg-yellow-100 text-yellow-700",
  standard:    "bg-blue-100 text-blue-700",
  accelerator: "bg-green-100 text-green-700",
};

const PERF_BADGE: Record<Row["performanceStatus"], string> = {
  "at-risk":    "bg-red-100 text-red-700",
  "developing": "bg-orange-100 text-orange-700",
  "meets":      "bg-slate-100 text-slate-600",
  "exceeds":    "bg-emerald-100 text-emerald-700",
  "outstanding":"bg-green-100 text-green-800",
};

function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  if (!active) return null;
  return dir === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
}

export default function CompensationTable({ rows }: { rows: Row[] }) {
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("totalCompensation");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 20;

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return rows
      .filter(r => {
        if (branch !== "all" && r.branchCode !== branch) return false;
        if (q && !r.fullName.toLowerCase().includes(q) &&
            !r.position.toLowerCase().includes(q) &&
            !r.employeeCode.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const diff = a[sortKey] - b[sortKey];
        return sortDir === "asc" ? diff : -diff;
      });
  }, [rows, search, branch, sortKey, sortDir]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
    setPage(0);
  }

  function handleSearch(v: string) { setSearch(v); setPage(0); }
  function handleBranch(v: string) { setBranch(v); setPage(0); }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="px-6 py-4 border-b border-slate-100">
        <h2 className="font-semibold text-slate-900 mb-3">Employee Compensation</h2>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-52">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search name, position, code…"
              value={search}
              onChange={e => handleSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={branch}
            onChange={e => handleBranch(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Branches</option>
            <option value="HO">HO</option>
            <option value="CS1">CS1</option>
            <option value="CS2">CS2</option>
          </select>
          <span className="text-xs text-slate-400">{filtered.length} employees</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Employee</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Branch</th>
              <th
                className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                onClick={() => toggleSort("baseSalary")}
              >
                <span className="inline-flex items-center gap-1 justify-end">
                  Base (M) <SortIcon active={sortKey === "baseSalary"} dir={sortDir} />
                </span>
              </th>
              <th
                className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                onClick={() => toggleSort("totalCompensation")}
              >
                <span className="inline-flex items-center gap-1 justify-end">
                  Total (M) <SortIcon active={sortKey === "totalCompensation"} dir={sortDir} />
                </span>
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wide">Tier</th>
              <th
                className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                onClick={() => toggleSort("kpiScore")}
              >
                <span className="inline-flex items-center gap-1 justify-end">
                  KPI <SortIcon active={sortKey === "kpiScore"} dir={sortDir} />
                </span>
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {visible.map(r => (
              <tr key={r.employeeCode} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">
                  <Link href={`/hr/${r.employeeId}`} className="hover:text-blue-600 transition-colors">
                    <div className="font-medium text-slate-900">{r.fullName}</div>
                    <div className="text-xs text-slate-400">{r.employeeCode} · {r.position}</div>
                  </Link>
                </td>
                <td className="px-4 py-3 text-slate-600">{r.branchCode}</td>
                <td className="px-4 py-3 text-right font-mono text-slate-700">{r.baseSalary.toFixed(1)}</td>
                <td className="px-4 py-3 text-right font-mono font-semibold text-slate-900">{r.totalCompensation.toFixed(1)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${TIER_BADGE[r.bonusTier]}`}>
                    {r.bonusTier}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-medium text-slate-700">{r.kpiScore}</span>
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${r.kpiScore >= 88 ? "bg-green-500" : r.kpiScore >= 75 ? "bg-blue-500" : r.kpiScore >= 60 ? "bg-yellow-500" : "bg-red-500"}`}
                        style={{ width: `${r.kpiScore}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${PERF_BADGE[r.performanceStatus]}`}>
                    {r.performanceStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Showing {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-3 py-1 text-xs border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Prev
            </button>
            {Array.from({ length: Math.min(pageCount, 7) }, (_, i) => {
              const p = pageCount <= 7 ? i : Math.max(0, Math.min(page - 3, pageCount - 7)) + i;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1 text-xs rounded border ${p === page ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 hover:bg-slate-50"}`}
                >
                  {p + 1}
                </button>
              );
            })}
            <button
              onClick={() => setPage(p => Math.min(pageCount - 1, p + 1))}
              disabled={page >= pageCount - 1}
              className="px-3 py-1 text-xs border border-slate-200 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
