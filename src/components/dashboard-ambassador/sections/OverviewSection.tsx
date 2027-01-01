import {
  ChartBarIcon,
  ClipboardDocumentCheckIcon,
  PaperAirplaneIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import AnalyticsOverview from "@/components/dashboard-member/sections/AnalyticsOverview";
import {
  OverviewActivity,
  OverviewAssignedTasks,
  OverviewHeader,
  OverviewQuickActions,
  OverviewStatGrid,
  OverviewTaskSummary,
  type OverviewAction,
  type OverviewStat,
} from "@/components/dashboard-member/sections/OverviewParts";

interface OverviewSectionProps {
  tasks: any[];
  blogs: any[];
  onNavigate: (section: string) => void;
  onTaskSelect: (taskId: string) => void;
}

export default function OverviewSection({
  tasks,
  blogs,
  onNavigate,
  onTaskSelect,
}: OverviewSectionProps) {
  const stats: OverviewStat[] = [
    {
      name: "Blogs",
      label: "My Blogs",
      section: "blog",
      icon: PencilSquareIcon,
      total: blogs.length,
      pending: blogs.filter((b: any) => b.status === "PENDING").length,
      approved: blogs.filter((b: any) => b.status === "APPROVED").length,
      color: "bg-rose-500",
      badge: "bg-rose-500/20 text-rose-300",
    },
    {
      name: "Tasks",
      label: "My Tasks",
      section: "submit",
      icon: ClipboardDocumentCheckIcon,
      total: tasks.length,
      pending: tasks.filter((t: any) => !t.status || t.status === "OPEN").length,
      approved: tasks.filter((t: any) => t.status === "COMPLETED").length,
      doneLabel: "completed",
      color: "bg-blue-500",
      badge: "bg-blue-500/20 text-blue-300",
    },
  ];
  const actions: OverviewAction[] = [
    { label: "Write Blog", section: "blog", color: "bg-rose-700 hover:bg-rose-600" },
    { label: "Submit Task", section: "submit", color: "bg-blue-700 hover:bg-blue-600", icon: PaperAirplaneIcon },
    { label: "View Submissions", section: "submissions", color: "bg-indigo-700 hover:bg-indigo-600", icon: ChartBarIcon },
  ];

  return (
    <div className="space-y-5 animate-fade-in max-w-7xl mx-auto text-slate-100">
      <OverviewHeader badge="Ambassador" />
      <OverviewStatGrid stats={stats} onNavigate={onNavigate} />

      <div className="grid lg:grid-cols-2 gap-5 items-stretch">
        <div className="flex min-w-0 flex-col gap-5">
          <OverviewQuickActions actions={actions} onNavigate={onNavigate} />
          <div className="grid sm:grid-cols-2 gap-5 flex-1">
            <OverviewActivity stats={stats} />
            <OverviewTaskSummary tasks={tasks} onNavigate={onNavigate} />
          </div>
        </div>

        <AnalyticsOverview blogs={blogs} />
      </div>

      <OverviewAssignedTasks
        tasks={tasks}
        onNavigate={onNavigate}
        onTaskSelect={onTaskSelect}
      />
    </div>
  );
}
