"use client";

import { useState } from "react";
import { CheckSquare, AlertTriangle, Clock, Filter, User } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import PageHeader from "@/components/ui/PageHeader";
import TaskCard from "@/components/tasks/TaskCard";
import { TASKS } from "@/lib/data/tasks";
import { MOCK_USERS } from "@/lib/data/mockUsers";
import { getVisibleTasksForUser } from "@/lib/helpers/permissionHelpers";

export default function TasksPage() {
  const [currentUserId, setCurrentUserId] = useState<string>(MOCK_USERS[0].id);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [filterBranch, setFilterBranch] = useState<string>("all");

  const currentUser = MOCK_USERS.find((u) => u.id === currentUserId) || MOCK_USERS[0];
  const visibleTasks = getVisibleTasksForUser(currentUser, TASKS);

  const totalVisible = visibleTasks.length;
  const overdue = visibleTasks.filter((t) => t.status === "overdue").length;
  const active = visibleTasks.filter((t) => t.status === "in-progress" || t.status === "todo").length;
  const done = visibleTasks.filter((t) => t.status === "done").length;

  const filtered = visibleTasks.filter((t) => {
    if (filterStatus !== "all" && t.status !== filterStatus) return false;
    if (filterPriority !== "all" && t.priority !== filterPriority) return false;
    if (filterBranch !== "all" && t.branchCode !== filterBranch) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Task Manager"
        subtitle="Task visibility filtered by role and organizational scope"
      />

      {/* Role simulator (Phase 3B) */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-800">
            <User size={16} />
            Role Simulator (Phase 3B)
          </div>
          <select
            value={currentUserId}
            onChange={(e) => setCurrentUserId(e.target.value)}
            className="text-sm border border-amber-300 rounded-lg px-3 py-1.5 bg-white text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            {MOCK_USERS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role} · {u.branchCode})
              </option>
            ))}
          </select>
          <span className="text-xs text-amber-700 bg-amber-100 px-2 py-1 rounded-lg">
            Viewing as: {currentUser.role} → {totalVisible} tasks visible
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Visible Tasks" value={totalVisible} icon={CheckSquare} iconColor="text-blue-600" />
        <StatCard label="Active" value={active} icon={Clock} iconColor="text-purple-600" />
        <StatCard label="Overdue" value={overdue} icon={AlertTriangle} iconColor="text-red-500" />
        <StatCard label="Completed" value={done} icon={CheckSquare} iconColor="text-green-600" />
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
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="review">In Review</option>
          <option value="done">Done</option>
          <option value="overdue">Overdue</option>
        </select>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Priority</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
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
        <span className="text-sm text-slate-400 ml-auto">{filtered.length} tasks</span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <CheckSquare size={40} className="mx-auto mb-3 opacity-30" />
          <p>No tasks match current filters or role scope</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((task) => <TaskCard key={task.id} task={task} />)}
        </div>
      )}
    </div>
  );
}
