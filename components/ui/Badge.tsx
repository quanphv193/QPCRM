interface BadgeProps {
  children: React.ReactNode;
  variant?: "green" | "yellow" | "red" | "blue" | "gray" | "purple" | "orange";
  size?: "sm" | "md";
  className?: string;
}

const variantStyles: Record<string, string> = {
  green: "bg-green-100 text-green-800 border border-green-200",
  yellow: "bg-yellow-100 text-yellow-800 border border-yellow-200",
  red: "bg-red-100 text-red-800 border border-red-200",
  blue: "bg-blue-100 text-blue-800 border border-blue-200",
  gray: "bg-slate-100 text-slate-700 border border-slate-200",
  purple: "bg-purple-100 text-purple-800 border border-purple-200",
  orange: "bg-orange-100 text-orange-800 border border-orange-200",
};

export default function Badge({ children, variant = "gray", size = "sm", className = "" }: BadgeProps) {
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1";
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${sizeClass} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; variant: BadgeProps["variant"] }> = {
    Active: { label: "Active", variant: "green" },
    "On Leave": { label: "On Leave", variant: "yellow" },
    Inactive: { label: "Inactive", variant: "red" },
    green: { label: "On Track", variant: "green" },
    yellow: { label: "At Risk", variant: "yellow" },
    red: { label: "Off Track", variant: "red" },
    todo: { label: "To Do", variant: "gray" },
    "in-progress": { label: "In Progress", variant: "blue" },
    review: { label: "In Review", variant: "purple" },
    done: { label: "Done", variant: "green" },
    overdue: { label: "Overdue", variant: "red" },
    low: { label: "Low", variant: "gray" },
    medium: { label: "Medium", variant: "blue" },
    high: { label: "High", variant: "orange" },
    critical: { label: "Critical", variant: "red" },
  };
  const config = map[status] || { label: status, variant: "gray" as const };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
