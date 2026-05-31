"use client";

import { useState } from "react";
import { Target, TrendingUp, AlertTriangle, Filter } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import PageHeader from "@/components/ui/PageHeader";
import KpiCard from "@/components/kpi/KpiCard";
import { KPIS } from "@/lib/data/kpis";
import { DEPARTMENTS } from "@/lib/data/departments";

export default function KpiPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterBranch, setFilterBranch] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const totalKpis = KPIS.length;
  const greenKpis = KPIS.filter((k) => k.status === "green").length;
  const yellowKpis = KPIS.filter((k) => k.status === "yellow").length;
  const redKpis = KPIS.filter((k) => k.status === "red").length;
  const avgCompletion = KPIS.length > 0
    ? Math.round(KPIS.reduce((acc, k) => acc + Math.min((k.actual / k.target) * 100, 100), 0) / KPIS.length)
    : 0;

  const categories = [...new Set(KPIS.map((k) => k.category))];

  const filtered = KPIS.filter((k) => {
    if (filterStatus !== "all" && k.status !== filterStatus) return false;
    if (filterBranch !== "all" && k.branchCode !== filterBranch) return false;
    if (filterCategory !== "all" && k.category !== filterCategory) return false;
    return true;
  });

  return (
    <div>
      <PageHeader title="KPI Tracker" subtitle="Key Performance Indicators across all branches and departments" />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total KPIs" value={totalKpis} icon={Target} iconColor="text-blue-600" />
        <StatCard label="Average Completion" value={`${avgCompletion}%`} icon={TrendingUp} iconColor="text-emerald-600" />
        <StatCard label="At Risk / Off Track" value={yellowKpis + redKpis} sub={`${yellowKpis} at risk · ${redKpis} off track`} icon={AlertTriangle} iconColor="text-red-500" />
        <StatCard
          label="On Track"
          value={greenKpis}
          sub={`${Math.round((greenKpis / Math.max(totalKpis, 1)) * 100)}% of total`}
          icon={TrendingUp}
          iconColor="text-green-600"
        />
      </div>

      {/* KPI Health bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-slate-800">KPI Health Overview</h2>
          <span className="text-sm text-slate-400">{totalKpis} total KPIs</span>
        </div>
        <div className="flex h-4 rounded-full overflow-hidden gap-0.5">
          {greenKpis > 0 && <div className="bg-green-500 transition-all" style={{ width: `${(greenKpis / totalKpis) * 100}%` }} title={`${greenKpis} on track`} />}
          {yellowKpis > 0 && <div className="bg-yellow-400 transition-all" style={{ width: `${(yellowKpis / totalKpis) * 100}%` }} title={`${yellowKpis} at risk`} />}
          {redKpis > 0 && <div className="bg-red-500 transition-all" style={{ width: `${(redKpis / totalKpis) * 100}%` }} title={`${redKpis} off track`} />}
        </div>
        <div className="flex items-center gap-6 mt-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-green-500" /> On Track ({greenKpis})</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-yellow-400" /> At Risk ({yellowKpis})</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500" /> Off Track ({redKpis})</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4 flex flex-wrap gap-3 items-center">
        <Filter size={16} className="text-slate-400" />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Status</option>
          <option value="green">On Track</option>
          <option value="yellow">At Risk</option>
          <option value="red">Off Track</option>
        </select>
        <select
          value={filterBranch}
          onChange={(e) => setFilterBranch(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Branches</option>
          <option value="HO">Head Office</option>
          <option value="CS1">Clinic Site 1</option>
          <option value="CS2">Clinic Site 2</option>
        </select>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <span className="text-sm text-slate-400 ml-auto">{filtered.length} of {totalKpis} KPIs</span>
      </div>

      {/* KPI grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <Target size={40} className="mx-auto mb-3 opacity-30" />
          <p>No KPIs match current filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((kpi) => <KpiCard key={kpi.id} kpi={kpi} showDepartment />)}
        </div>
      )}
    </div>
  );
}
