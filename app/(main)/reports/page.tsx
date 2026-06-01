import {
  BarChart3, Target, Building2, AlertTriangle, TrendingUp, LineChart,
  DollarSign, PieChart, Users, CalendarCheck, ArrowRightCircle,
  CheckSquare, Layers, ClipboardList, Stethoscope, Award, Shield,
  GitBranch, TrendingDown, BarChart2, Network, Clock, FileText,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { getReportCards } from "@/lib/data/reports";
import type { ReportCard } from "@/lib/types";

// Icon name → component map
const ICON_MAP: Record<string, React.ElementType> = {
  BarChart3, Target, Building2, AlertTriangle, TrendingUp, LineChart,
  DollarSign, PieChart, Users, CalendarCheck, ArrowRightCircle,
  CheckSquare, Layers, ClipboardList, Stethoscope, Award, Shield,
  GitBranch, TrendingDown, BarChart2, Network, Clock, FileText,
  FunnelChart: BarChart3, // fallback for unsupported icons
  Megaphone: FileText,
};

const CATEGORY_META: Record<
  ReportCard["category"],
  { label: string; description: string; color: string; headerBg: string }
> = {
  executive:  { label: "Executive",         description: "C-suite KPIs, branch scorecards, and risk alerts",        color: "text-blue-700",   headerBg: "bg-blue-50 border-blue-200"   },
  finance:    { label: "Finance",            description: "Revenue, compensation, and profitability analysis",       color: "text-emerald-700",headerBg: "bg-emerald-50 border-emerald-200"},
  crm:        { label: "CRM / Patient",      description: "Lead funnel, appointment rates, and patient lifecycle",  color: "text-purple-700", headerBg: "bg-purple-50 border-purple-200" },
  operations: { label: "Operations",         description: "Task execution, workload, and branch ops scoring",       color: "text-amber-700",  headerBg: "bg-amber-50 border-amber-200"  },
  hr:         { label: "HR & People",        description: "Headcount, org structure, performance, and RBAC",        color: "text-rose-700",   headerBg: "bg-rose-50 border-rose-200"    },
  marketing:  { label: "Marketing",          description: "Campaign performance, CPL, and channel attribution",     color: "text-indigo-700", headerBg: "bg-indigo-50 border-indigo-200" },
};

const STATUS_BADGE = {
  "ready":        "bg-green-100 text-green-700 border border-green-200",
  "partial":      "bg-yellow-100 text-yellow-700 border border-yellow-200",
  "coming-soon":  "bg-slate-100 text-slate-500 border border-slate-200",
} as const;

const STATUS_LABEL = {
  "ready":       "Ready",
  "partial":     "Partial",
  "coming-soon": "Coming Soon",
} as const;

function ReportCardComponent({ card }: { card: ReportCard }) {
  const Icon = ICON_MAP[card.icon] ?? BarChart3;
  const isReady = card.status === "ready";
  const isPartial = card.status === "partial";
  const isAvailable = isReady || isPartial;

  return (
    <div className={`bg-white rounded-xl border shadow-sm flex flex-col transition-shadow hover:shadow-md ${isAvailable ? "border-slate-200" : "border-slate-100 opacity-75"}`}>
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className={`p-2.5 rounded-lg ${isReady ? "bg-blue-50" : isPartial ? "bg-yellow-50" : "bg-slate-50"}`}>
            <Icon size={18} className={isReady ? "text-blue-600" : isPartial ? "text-yellow-600" : "text-slate-400"} />
          </div>
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_BADGE[card.status]}`}>
            {STATUS_LABEL[card.status]}
          </span>
        </div>

        <h3 className="font-semibold text-slate-900 text-sm mb-1.5">{card.title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed">{card.description}</p>

        {card.lastUpdated && (
          <div className="mt-3 flex items-center gap-1 text-xs text-slate-400">
            <Clock size={11} />
            <span>Updated {card.lastUpdated}</span>
          </div>
        )}
      </div>

      {/* Source data footer */}
      <div className="px-5 pb-4">
        <div className="flex flex-wrap gap-1 mb-3">
          {card.sourceData.map(src => (
            <span key={src} className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-slate-100 text-slate-500 font-mono">
              {src}
            </span>
          ))}
        </div>
        <button
          disabled={!isAvailable}
          className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
            isReady
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : isPartial
              ? "bg-yellow-500 hover:bg-yellow-600 text-white"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          {isReady ? "View Report" : isPartial ? "View Preview" : "Not Available"}
        </button>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const allCards = getReportCards();
  const categories = (Object.keys(CATEGORY_META) as ReportCard["category"][]);

  const readyCount = allCards.filter(c => c.status === "ready").length;
  const partialCount = allCards.filter(c => c.status === "partial").length;
  const comingSoonCount = allCards.filter(c => c.status === "coming-soon").length;

  return (
    <div>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Business intelligence reports across executive, operations, HR, finance, CRM, and marketing"
        actions={
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5 text-green-700">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              {readyCount} Ready
            </span>
            <span className="flex items-center gap-1.5 text-yellow-700">
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              {partialCount} Partial
            </span>
            <span className="flex items-center gap-1.5 text-slate-500">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              {comingSoonCount} Planned
            </span>
          </div>
        }
      />

      {/* Summary bar */}
      <div className="flex items-center gap-2 mb-6 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden flex">
          <div className="bg-green-500 h-full" style={{ width: `${(readyCount / allCards.length) * 100}%` }} />
          <div className="bg-yellow-500 h-full" style={{ width: `${(partialCount / allCards.length) * 100}%` }} />
        </div>
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {readyCount + partialCount} of {allCards.length} reports available
        </span>
      </div>

      {/* Category sections */}
      <div className="space-y-8">
        {categories.map(cat => {
          const meta = CATEGORY_META[cat];
          const cards = allCards.filter(c => c.category === cat);
          if (cards.length === 0) return null;

          const catReady = cards.filter(c => c.status === "ready").length;
          const catPartial = cards.filter(c => c.status === "partial").length;

          return (
            <section key={cat}>
              {/* Category header */}
              <div className={`flex items-center justify-between px-4 py-3 rounded-xl border mb-4 ${meta.headerBg}`}>
                <div>
                  <h2 className={`font-bold text-base ${meta.color}`}>{meta.label}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{meta.description}</p>
                </div>
                <div className="text-right text-xs">
                  <div className={`font-semibold ${meta.color}`}>{cards.length} reports</div>
                  <div className="text-slate-400">{catReady} ready · {catPartial} partial</div>
                </div>
              </div>

              {/* Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {cards.map(card => (
                  <ReportCardComponent key={card.id} card={card} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-200 text-center text-xs text-slate-400">
        Reports marked &quot;Coming Soon&quot; require CRM, EMR, or Ads Platform integration.
        Contact your system administrator to enable additional data sources.
      </div>
    </div>
  );
}
