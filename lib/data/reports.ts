import type { ReportCard } from '../types';

// ─── Report definitions ───────────────────────────────────────────────────────
// Source data refers to existing dataset keys, not new fake data.

export const REPORT_CARDS: ReportCard[] = [
  // ── Executive ─────────────────────────────────────────────────────────────
  {
    id: 'rpt-exec-001', title: 'Executive Performance Summary',
    description: 'Overall company KPI health, headcount, task execution, and branch performance in one view.',
    category: 'executive', lastUpdated: '2026-05-31',
    sourceData: ['KPIS', 'EMPLOYEES', 'TASKS', 'DEPARTMENTS'],
    status: 'ready', icon: 'BarChart3',
  },
  {
    id: 'rpt-exec-002', title: 'Company KPI Health',
    description: 'Aggregated KPI status across all branches and departments with trend analysis.',
    category: 'executive', lastUpdated: '2026-05-31',
    sourceData: ['KPIS'], status: 'ready', icon: 'Target',
  },
  {
    id: 'rpt-exec-003', title: 'Branch Performance Overview',
    description: 'Side-by-side comparison of HO, CS1, and CS2 on key operational and financial metrics.',
    category: 'executive', lastUpdated: '2026-05-31',
    sourceData: ['KPIS', 'TASKS', 'EMPLOYEES'], status: 'ready', icon: 'Building2',
  },
  {
    id: 'rpt-exec-004', title: 'Risk & Alert Summary',
    description: 'Consolidated view of overdue tasks, red KPIs, compliance flags, and at-risk employees.',
    category: 'executive', lastUpdated: '2026-05-31',
    sourceData: ['KPIS', 'TASKS', 'COMPENSATION'], status: 'partial', icon: 'AlertTriangle',
  },

  // ── Finance ───────────────────────────────────────────────────────────────
  {
    id: 'rpt-fin-001', title: 'Revenue by Branch',
    description: 'Monthly and quarterly revenue breakdown across HO, CS1, and CS2.',
    category: 'finance', lastUpdated: '2026-05-28',
    sourceData: ['KPIS', 'COMPENSATION'], status: 'partial', icon: 'TrendingUp',
  },
  {
    id: 'rpt-fin-002', title: 'Revenue vs Target',
    description: 'Actual revenue against targets by branch and department with variance analysis.',
    category: 'finance', lastUpdated: '2026-05-28',
    sourceData: ['KPIS'], status: 'partial', icon: 'LineChart',
  },
  {
    id: 'rpt-fin-003', title: 'Compensation Summary',
    description: 'Total payroll, bonus pools, and average compensation by branch, division, and role group.',
    category: 'finance', lastUpdated: '2026-05-31',
    sourceData: ['COMPENSATION', 'EMPLOYEES'], status: 'ready', icon: 'DollarSign',
  },
  {
    id: 'rpt-fin-004', title: 'Profit & Margin Overview',
    description: 'Gross profit, EBITDA, and operating margin by branch. Requires financial integration.',
    category: 'finance', lastUpdated: '', sourceData: ['Finance System'],
    status: 'coming-soon', icon: 'PieChart',
  },

  // ── CRM / Patient ─────────────────────────────────────────────────────────
  {
    id: 'rpt-crm-001', title: 'Lead to Appointment Conversion',
    description: 'Funnel from new leads through consultations to confirmed appointments.',
    category: 'crm', lastUpdated: '', sourceData: ['CRM Module'],
    status: 'coming-soon', icon: 'FunnelChart',
  },
  {
    id: 'rpt-crm-002', title: 'Appointment Completion Rate',
    description: 'Scheduled vs completed vs no-show appointments by branch and doctor.',
    category: 'crm', lastUpdated: '', sourceData: ['CRM Module', 'EMR'],
    status: 'coming-soon', icon: 'CalendarCheck',
  },
  {
    id: 'rpt-crm-003', title: 'Treatment Conversion',
    description: 'How many consultations result in active treatment plans, by specialty.',
    category: 'crm', lastUpdated: '', sourceData: ['CRM Module', 'EMR'],
    status: 'coming-soon', icon: 'ArrowRightCircle',
  },
  {
    id: 'rpt-crm-004', title: 'Patient Lifecycle / RFM',
    description: 'Recency, frequency, and monetary value analysis of patient base.',
    category: 'crm', lastUpdated: '', sourceData: ['CRM Module'],
    status: 'coming-soon', icon: 'Users',
  },

  // ── Operations ────────────────────────────────────────────────────────────
  {
    id: 'rpt-ops-001', title: 'Task Execution Report',
    description: 'Task completion rates, overdue ratios, and workload distribution across departments.',
    category: 'operations', lastUpdated: '2026-05-31',
    sourceData: ['TASKS', 'EMPLOYEES', 'DEPARTMENTS'], status: 'ready', icon: 'CheckSquare',
  },
  {
    id: 'rpt-ops-002', title: 'Department Workload',
    description: 'Active tasks, team capacity, and workload per department and branch.',
    category: 'operations', lastUpdated: '2026-05-31',
    sourceData: ['TASKS', 'DEPARTMENTS', 'EMPLOYEES'], status: 'ready', icon: 'Layers',
  },
  {
    id: 'rpt-ops-003', title: 'Branch Operations Scorecard',
    description: 'Combined operations score for CS1 and CS2: tasks, KPIs, staffing, incidents.',
    category: 'operations', lastUpdated: '2026-05-28',
    sourceData: ['TASKS', 'KPIS', 'EMPLOYEES'], status: 'partial', icon: 'ClipboardList',
  },
  {
    id: 'rpt-ops-004', title: 'Doctor Utilization',
    description: 'Scheduled hours vs actual patient hours for doctors across CS1 and CS2.',
    category: 'operations', lastUpdated: '', sourceData: ['EMR', 'Appointments'],
    status: 'coming-soon', icon: 'Stethoscope',
  },

  // ── HR ────────────────────────────────────────────────────────────────────
  {
    id: 'rpt-hr-001', title: 'Headcount by Branch',
    description: 'Employee count per branch with active/on-leave/inactive breakdown.',
    category: 'hr', lastUpdated: '2026-05-31',
    sourceData: ['EMPLOYEES'], status: 'ready', icon: 'Users',
  },
  {
    id: 'rpt-hr-002', title: 'Headcount by Department',
    description: 'Employee distribution across all 29 departments with level breakdown.',
    category: 'hr', lastUpdated: '2026-05-31',
    sourceData: ['EMPLOYEES', 'DEPARTMENTS'], status: 'ready', icon: 'Building2',
  },
  {
    id: 'rpt-hr-003', title: 'Organization Structure',
    description: 'Visual org chart from CEO to staff across HO divisions and branch teams.',
    category: 'hr', lastUpdated: '2026-05-31',
    sourceData: ['EMPLOYEES', 'DEPARTMENTS', 'DIVISIONS'], status: 'ready', icon: 'Network',
  },
  {
    id: 'rpt-hr-004', title: 'Employee Performance',
    description: 'KPI scores, task completion, and compensation tier by employee and role group.',
    category: 'hr', lastUpdated: '2026-05-31',
    sourceData: ['COMPENSATION', 'KPIS', 'TASKS', 'EMPLOYEES'], status: 'partial', icon: 'Award',
  },
  {
    id: 'rpt-hr-005', title: 'Role & Permission Coverage',
    description: 'Distribution of RBAC roles across branches and departments. Identifies coverage gaps.',
    category: 'hr', lastUpdated: '2026-05-31',
    sourceData: ['EMPLOYEES', 'MOCK_USERS'], status: 'partial', icon: 'Shield',
  },

  // ── Marketing ─────────────────────────────────────────────────────────────
  {
    id: 'rpt-mkt-001', title: 'Source Attribution',
    description: 'Which channels drive new patient bookings: organic, paid, referral, social.',
    category: 'marketing', lastUpdated: '', sourceData: ['CRM Module', 'Ads Platform'],
    status: 'coming-soon', icon: 'GitBranch',
  },
  {
    id: 'rpt-mkt-002', title: 'Campaign Performance',
    description: 'Impressions, clicks, leads, and bookings per marketing campaign.',
    category: 'marketing', lastUpdated: '', sourceData: ['Ads Platform', 'CRM Module'],
    status: 'coming-soon', icon: 'Megaphone',
  },
  {
    id: 'rpt-mkt-003', title: 'CPL / CPQL',
    description: 'Cost per lead and cost per qualified lead by channel and branch.',
    category: 'marketing', lastUpdated: '', sourceData: ['Ads Platform'],
    status: 'coming-soon', icon: 'TrendingDown',
  },
  {
    id: 'rpt-mkt-004', title: 'Revenue by Channel',
    description: 'Attributed revenue broken down by marketing source and campaign type.',
    category: 'marketing', lastUpdated: '', sourceData: ['CRM Module', 'Finance System'],
    status: 'coming-soon', icon: 'BarChart2',
  },
];

export function getReportCards(): ReportCard[] {
  return REPORT_CARDS;
}

export function getReportsByCategory(category: ReportCard['category']): ReportCard[] {
  return REPORT_CARDS.filter(r => r.category === category);
}

export function getReportStatus(id: string): ReportCard['status'] | undefined {
  return REPORT_CARDS.find(r => r.id === id)?.status;
}
