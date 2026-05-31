import { User, AlertCircle, Clock } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import type { Task } from "@/lib/types";

interface TaskCardProps {
  task: Task;
  showAssignee?: boolean;
}

const priorityBorder: Record<string, string> = {
  low: "border-l-slate-300",
  medium: "border-l-blue-400",
  high: "border-l-orange-400",
  critical: "border-l-red-500",
};

// Deterministic date check — reference date is build time only, not per-render
const REF_DATE = new Date("2026-05-31");

export default function TaskCard({ task, showAssignee = true }: TaskCardProps) {
  const dueDate = new Date(task.dueDate);
  const isOverdue = task.status === "overdue" || (task.dueDate && dueDate < REF_DATE && task.status !== "done");
  const daysLeft = Math.ceil((dueDate.getTime() - REF_DATE.getTime()) / 86400000);

  return (
    <div className={`bg-white rounded-lg border border-slate-200 border-l-4 ${priorityBorder[task.priority]} p-4 hover:shadow-sm transition-shadow`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-slate-400">{task.code}</span>
            {task.priority === "critical" && <AlertCircle size={12} className="text-red-500" />}
          </div>
          <h3 className="text-sm font-medium text-slate-800 leading-tight">{task.title}</h3>
          {task.description && (
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">{task.description}</p>
          )}
          {task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{tag}</span>
              ))}
            </div>
          )}
        </div>
        <StatusBadge status={task.status} />
      </div>

      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100">
        {showAssignee && task.assigneeEmployeeCode && (
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <User size={11} />
            <span>{task.assigneeEmployeeCode}</span>
          </div>
        )}
        <div className={`flex items-center gap-1 text-xs ml-auto ${isOverdue ? "text-red-500 font-medium" : "text-slate-400"}`}>
          {isOverdue ? <AlertCircle size={11} /> : <Clock size={11} />}
          {isOverdue
            ? `${Math.abs(daysLeft)}d overdue`
            : daysLeft === 0
            ? "Due today"
            : daysLeft > 0
            ? `${daysLeft}d left`
            : task.dueDate}
        </div>
      </div>
    </div>
  );
}
