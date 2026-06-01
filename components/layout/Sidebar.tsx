"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Target, CheckSquare, Users, Building2,
  DollarSign, BarChart3, ChevronDown, ChevronRight,
  HeartPulse, TrendingUp, AlertTriangle, Activity, LineChart,
} from "lucide-react";
import { getSidebarPerformanceSummary } from "@/lib/helpers/compensationHelpers";
import { EMPLOYEES } from "@/lib/data/employees";
import { KPIS } from "@/lib/data/kpis";
import { getCompensationRecords } from "@/lib/data/compensation";

// Compute widget data once at module level (pure, deterministic)
const perfSummary = getSidebarPerformanceSummary();
const employeeCount = EMPLOYEES.length;
const kpiGreen = KPIS.filter(k => k.status === "green").length;
const kpiTotal = KPIS.length;
const atRiskCount = getCompensationRecords().filter(r => r.performanceStatus === "at-risk").length;

const STORAGE_KEY = "qpcrm-sidebar-collapsed";

type NavItem = { href: string; label: string; icon: React.ElementType };
type Group = { id: string; label: string; icon: React.ElementType; defaultOpen: boolean; items: NavItem[] };

const NAV_GROUPS: Group[] = [
  {
    id: "executive",
    label: "Executive",
    icon: BarChart3,
    defaultOpen: true,
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    id: "operations",
    label: "Operations",
    icon: Activity,
    defaultOpen: true,
    items: [
      { href: "/kpi", label: "KPI Tracker", icon: Target },
      { href: "/tasks", label: "Tasks", icon: CheckSquare },
    ],
  },
  {
    id: "people",
    label: "People",
    icon: Users,
    defaultOpen: true,
    items: [
      { href: "/hr", label: "People & HR", icon: Users },
      { href: "/departments", label: "Departments", icon: Building2 },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    icon: DollarSign,
    defaultOpen: true,
    items: [
      { href: "/compensation", label: "Compensation", icon: DollarSign },
    ],
  },
  {
    id: "reports",
    label: "Reports & Analytics",
    icon: LineChart,
    defaultOpen: true,
    items: [
      { href: "/reports", label: "Reports", icon: BarChart3 },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {
      return {};
    }
  });

  function toggleGroup(id: string) {
    setCollapsed(prev => {
      const next = { ...prev, [id]: !prev[id] };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  const isGroupOpen = (group: Group) => collapsed[group.id] !== true;

  return (
    <aside
      className="fixed inset-y-0 left-0 w-64 flex flex-col z-30"
      style={{ backgroundColor: "var(--sidebar-bg)" }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-700">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600">
          <HeartPulse className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="font-bold text-white text-sm tracking-wide">QPCRM</div>
          <div className="text-xs text-slate-400">Healthcare BOS</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto scrollbar-thin">
        {NAV_GROUPS.map(group => {
          const GroupIcon = group.icon;
          const open = isGroupOpen(group);
          const hasActive = group.items.some(i => isActive(i.href));

          return (
            <div key={group.id} className="mb-1">
              {/* Group header button */}
              <button
                onClick={() => toggleGroup(group.id)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors ${
                  hasActive ? "text-blue-400" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <GroupIcon size={12} className="flex-shrink-0" />
                <span className="flex-1 text-left">{group.label}</span>
                {open ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
              </button>

              {/* Group items */}
              {open && (
                <div className="mt-0.5 space-y-0.5 mb-1">
                  {group.items.map(({ href, label, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                        isActive(href)
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-white hover:bg-slate-700"
                      }`}
                    >
                      <Icon size={16} className="flex-shrink-0" />
                      <span className="flex-1">{label}</span>
                      {isActive(href) && <ChevronRight size={12} className="opacity-70" />}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Performance Widget */}
      <div className="mx-3 mb-3 p-3 rounded-xl border border-slate-700 bg-slate-800/50">
        <div className="flex items-center gap-1.5 mb-2.5">
          <TrendingUp size={12} className="text-blue-400" />
          <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">System Health</span>
        </div>

        {/* Performance bar */}
        <div className="mb-2.5">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400">Overall Performance</span>
            <span className={`font-semibold ${
              perfSummary.overallPerformancePct >= 80 ? "text-green-400" :
              perfSummary.overallPerformancePct >= 60 ? "text-yellow-400" : "text-red-400"
            }`}>
              {perfSummary.overallPerformancePct}%
            </span>
          </div>
          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                perfSummary.overallPerformancePct >= 80 ? "bg-green-500" :
                perfSummary.overallPerformancePct >= 60 ? "bg-yellow-500" : "bg-red-500"
              }`}
              style={{ width: `${perfSummary.overallPerformancePct}%` }}
            />
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
            <span className="text-slate-400">KPIs</span>
            <span className="text-slate-200 font-medium ml-auto">{kpiGreen}/{kpiTotal}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <AlertTriangle size={10} className="text-yellow-500 flex-shrink-0" />
            <span className="text-slate-400">At-risk</span>
            <span className={`font-medium ml-auto ${atRiskCount > 0 ? "text-yellow-400" : "text-slate-200"}`}>
              {atRiskCount}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity size={10} className="text-blue-400 flex-shrink-0" />
            <span className="text-slate-400">Staff</span>
            <span className="text-slate-200 font-medium ml-auto">{employeeCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Building2 size={10} className="text-purple-400 flex-shrink-0" />
            <span className="text-slate-400">Branches</span>
            <span className="text-slate-200 font-medium ml-auto">3</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
