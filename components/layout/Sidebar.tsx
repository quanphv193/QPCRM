"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Target,
  CheckSquare,
  Users,
  Building2,
  ChevronRight,
  Activity,
  HeartPulse,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/kpi", label: "KPI Tracker", icon: Target },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/hr", label: "People & HR", icon: Users },
  { href: "/departments", label: "Departments", icon: Building2 },
];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed inset-y-0 left-0 w-64 flex flex-col z-30" style={{ backgroundColor: "var(--sidebar-bg)" }}>
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-700">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600">
          <HeartPulse className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="font-bold text-white text-sm tracking-wide">QPCRM</div>
          <div className="text-xs text-slate-400">Healthcare ERP</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        <div className="px-2 py-1 mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Main Menu</span>
        </div>
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group ${
              isActive(href)
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-700"
            }`}
          >
            <Icon className="w-4.5 h-4.5 flex-shrink-0" size={18} />
            <span className="flex-1">{label}</span>
            {isActive(href) && <ChevronRight size={14} className="opacity-70" />}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-slate-700">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Activity size={12} />
          <span>International Hospital Chain</span>
        </div>
        <div className="text-xs text-slate-600 mt-1">HO · CS1 · CS2 · 270 Staff</div>
      </div>
    </aside>
  );
}
