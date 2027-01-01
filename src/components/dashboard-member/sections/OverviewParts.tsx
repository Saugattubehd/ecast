import type { ComponentType } from "react";
import {
  BoltIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  ClockIcon,
  ListBulletIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

type OverviewIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

export const overviewPanel =
  "bg-[#1e2b3b] p-4 rounded-lg border border-slate-700 shadow-sm";

export interface OverviewStat {
  name: string;
  label: string;
  section: string;
  icon: OverviewIcon;
  total: number;
  pending: number;
  approved: number;
  rejected?: number;
  /** Word used for the finished count; defaults to "approved". */
  doneLabel?: string;
  color: string;
  badge: string;
}

export interface OverviewAction {
  label: string;
  section: string;
  color: string;
  icon?: OverviewIcon;
}

type Navigate = (section: string) => void;

export function OverviewHeader({ badge }: { badge: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
      <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-medium text-indigo-300">
        {badge}
      </span>
    </div>
  );
}

export function OverviewStatGrid({
  stats,
  onNavigate,
  className = "",
}: {
  stats: OverviewStat[];
  onNavigate: Navigate;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${className}`}>
      {stats.map(
        ({ label, section, icon: Icon, total, pending, approved, doneLabel = "approved", color, badge }) => (
          <button
            key={section}
            type="button"
            onClick={() => onNavigate(section)}
            className="group min-w-0 rounded-lg border border-slate-700 bg-[#1e2b3b] p-4 text-left shadow-sm transition hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <div className="mb-3 flex items-start justify-between">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full shadow-md ${color}`}>
                <Icon className="h-5 w-5 transition-transform group-hover:scale-110" />
              </span>
              <span className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium ${badge}`}>
                {total}
              </span>
            </div>
            <h3 className="mb-1 text-sm font-semibold">{label}</h3>
            <p className="text-2xl font-bold leading-tight">{pending}</p>
            <p className="mt-1 text-xs text-slate-400">
              {approved} {doneLabel}
            </p>
          </button>
        ),
      )}
    </div>
  );
}

export function OverviewQuickActions({
  actions,
  onNavigate,
}: {
  actions: OverviewAction[];
  onNavigate: Navigate;
}) {
  return (
    <div className={overviewPanel}>
      <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
        <BoltIcon className="w-4 h-4 text-slate-400" />
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {actions.map(({ label, section, color, icon: Icon = PlusIcon }) => (
          <button
            key={section}
            type="button"
            onClick={() => onNavigate(section)}
            className={`px-3 py-1.5 rounded-md transition flex items-center gap-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${color}`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" /> {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OverviewActivity({ stats }: { stats: OverviewStat[] }) {
  return (
    <div className={overviewPanel}>
      <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
        <ListBulletIcon className="w-4 h-4 text-slate-400" />
        Recent Activity
      </h3>
      <ul className="divide-y divide-slate-700/80">
        {stats.map(
          ({ name, section, icon: Icon, total, pending, approved, rejected = 0, doneLabel = "approved", badge }) => (
            <li key={section} className="flex items-center gap-3 py-2">
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${badge}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-slate-200">{name}</span>
                <span className="block text-[11px] leading-4 text-slate-400">
                  {approved} {doneLabel} ·{" "}
                  <span className={pending > 0 ? "text-amber-300" : undefined}>
                    {pending} pending
                  </span>
                  {rejected > 0 && (
                    <>
                      {" "}· <span className="text-red-300">{rejected} rejected</span>
                    </>
                  )}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums" aria-label={`${total} total`}>
                {total}
              </span>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

export function OverviewTaskSummary({
  tasks,
  onNavigate,
}: {
  tasks: any[];
  onNavigate: Navigate;
}) {
  const rows = [
    { label: "Total", value: tasks.length },
    { label: "Completed", value: tasks.filter((t: any) => t.status === "COMPLETED").length },
    { label: "Submitted", value: tasks.filter((t: any) => t.status === "SUBMITTED").length },
    { label: "Pending", value: tasks.filter((t: any) => !t.status || t.status === "OPEN").length },
  ];
  return (
    <div className={`flex flex-col ${overviewPanel}`}>
      <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
        <CheckCircleIcon className="w-4 h-4 text-slate-400" />
        Task Summary
      </h3>
      <div className="divide-y divide-slate-700/80 text-xs">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex justify-between items-center py-2">
            <span className="text-slate-400">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onNavigate("submit")}
        className="w-full mt-auto pt-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <span className="bg-indigo-600 hover:bg-indigo-500 p-2 rounded-md transition flex items-center justify-center gap-2 text-xs font-medium">
          <PlusIcon className="w-3.5 h-3.5" /> Submit Task
        </span>
      </button>
    </div>
  );
}

function TaskCard({ task, onSubmit }: { task: any; onSubmit: () => void }) {
  const dueDate = task.due_date ? new Date(task.due_date) : null;
  const isOverdue = dueDate && dueDate < new Date();
  const formattedDate = dueDate
    ? dueDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No deadline";

  return (
    <div className="group bg-gradient-to-r from-gray-900/60 to-gray-800/60 rounded-lg border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300 overflow-hidden">
      <div className="p-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h4 className="font-semibold text-sm text-white group-hover:text-blue-300 transition-colors">
                {task.title}
              </h4>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                  task.status === "COMPLETED"
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : task.status === "SUBMITTED"
                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                    : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                }`}
              >
                {task.status || "OPEN"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ClockIcon className="w-3 h-3" />
              <span className={isOverdue ? "text-red-400 font-semibold" : ""}>
                Due: {formattedDate}
                {isOverdue && " (Overdue!)"}
              </span>
            </div>
          </div>
          <button
            onClick={onSubmit}
            className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 rounded-lg text-xs font-medium transition-all duration-300 border border-blue-500/30 whitespace-nowrap"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export function OverviewAssignedTasks({
  tasks,
  onNavigate,
  onTaskSelect,
}: {
  tasks: any[];
  onNavigate: Navigate;
  onTaskSelect: (taskId: string) => void;
}) {
  if (tasks.length === 0) return null;
  return (
    <div className={overviewPanel}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <ClipboardDocumentCheckIcon className="w-4 h-4 text-blue-400" />
          Tasks Assigned
        </h3>
        <button
          onClick={() => onNavigate("submit")}
          className="text-xs text-blue-400 hover:text-blue-300 font-medium hover:underline"
        >
          View all →
        </button>
      </div>
      <div className="space-y-1.5">
        {tasks.slice(0, 3).map((t: any) => (
          <TaskCard
            key={t.id}
            task={t}
            onSubmit={() => {
              onTaskSelect(t.id);
              onNavigate("submit");
            }}
          />
        ))}
        {tasks.length > 3 && (
          <div className="text-center pt-1">
            <button
              onClick={() => onNavigate("submit")}
              className="text-xs text-gray-400 hover:text-gray-300"
            >
              +{tasks.length - 3} more tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
