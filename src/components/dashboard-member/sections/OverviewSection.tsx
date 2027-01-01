import {
  BellIcon,
  FolderIcon,
  CalendarIcon,
  ClockIcon,
  PencilSquareIcon,
  ArchiveBoxIcon,
} from "@heroicons/react/24/outline";
import AnalyticsOverview from "./AnalyticsOverview";
import {
  OverviewActivity,
  OverviewAssignedTasks,
  OverviewHeader,
  OverviewQuickActions,
  OverviewStatGrid,
  OverviewTaskSummary,
  overviewPanel,
  type OverviewAction,
  type OverviewStat,
} from "./OverviewParts";

interface OverviewSectionProps {
  tasks: any[];
  notices: any[];
  blogs: any[];
  projects: any[];
  events: any[];
  research?: any[];
  onNavigate: (section: string) => void;
  onTaskSelect: (taskId: string) => void;
}

export default function OverviewSection({
  tasks,
  notices,
  blogs,
  projects,
  events,
  research = [],
  onNavigate,
  onTaskSelect,
}: OverviewSectionProps) {
  const sorted = [...notices].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  // Calculate content stats
  const approvedBlogs = blogs.filter(
    (b: any) => b.status === "APPROVED"
  ).length;
  const pendingBlogs = blogs.filter((b: any) => b.status === "PENDING").length;
  const approvedNotices = notices.filter(
    (n: any) => n.status === "APPROVED"
  ).length;
  const pendingNotices = notices.filter(
    (n: any) => n.status === "PENDING"
  ).length;
  const approvedEvents = events.filter(
    (e: any) => e.status === "APPROVED"
  ).length;
  const pendingEvents = events.filter(
    (e: any) => e.status === "PENDING"
  ).length;
  const approvedProjects = projects.filter(
    (p: any) => p.status === "APPROVED"
  ).length;
  const pendingProjects = projects.filter(
    (p: any) => p.status === "PENDING"
  ).length;
  const approvedResearch = research.filter(
    (r: any) => r.status === "APPROVED"
  ).length;
  const pendingResearch = research.filter(
    (r: any) => r.status === "PENDING"
  ).length;

  const stats: OverviewStat[] = [
    { name: "Notices", label: "My Notices", section: "notices", icon: BellIcon, total: notices.length, pending: pendingNotices, approved: approvedNotices, color: "bg-indigo-500", badge: "bg-indigo-500/20 text-indigo-300" },
    { name: "Blogs", label: "My Blogs", section: "blog", icon: PencilSquareIcon, total: blogs.length, pending: pendingBlogs, approved: approvedBlogs, color: "bg-rose-500", badge: "bg-rose-500/20 text-rose-300" },
    { name: "Events", label: "My Events", section: "event", icon: CalendarIcon, total: events.length, pending: pendingEvents, approved: approvedEvents, color: "bg-blue-500", badge: "bg-blue-500/20 text-blue-300" },
    { name: "Projects", label: "My Projects", section: "project", icon: FolderIcon, total: projects.length, pending: pendingProjects, approved: approvedProjects, color: "bg-emerald-500", badge: "bg-emerald-500/20 text-emerald-300" },
    { name: "Research", label: "My Research", section: "research", icon: ArchiveBoxIcon, total: research.length, pending: pendingResearch, approved: approvedResearch, color: "bg-amber-500", badge: "bg-amber-500/20 text-amber-300" },
  ];
  const actions: OverviewAction[] = [
    { label: "Notice", section: "notices", color: "bg-indigo-700 hover:bg-indigo-600" },
    { label: "Blog", section: "blog", color: "bg-rose-700 hover:bg-rose-600" },
    { label: "Project", section: "project", color: "bg-emerald-700 hover:bg-emerald-600" },
    { label: "Event", section: "event", color: "bg-blue-700 hover:bg-blue-600" },
    { label: "Gallery", section: "gallery", color: "bg-teal-700 hover:bg-teal-600" },
    { label: "Research", section: "research", color: "bg-amber-700 hover:bg-amber-600" },
  ];

  return (
    <div className="space-y-5 animate-fade-in max-w-7xl mx-auto text-slate-100">
      <OverviewHeader badge="Welcome & Today" />
      <OverviewStatGrid stats={stats} onNavigate={onNavigate} className="lg:grid-cols-5" />

      {/* Two Column Layout */}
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

      {/* Recent Notices */}
      {sorted.length > 0 && (
        <div className={overviewPanel}>
          <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <BellIcon className="w-4 h-4 text-purple-400" />
            Recent Notices
          </h3>
          <div className="space-y-1.5">
            {sorted.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="group bg-gradient-to-r from-gray-900/60 to-gray-800/60 p-2 rounded-lg border border-gray-700/50 hover:border-purple-500/30 transition-all duration-300"
              >
                <h4 className="font-semibold text-xs text-purple-300 group-hover:text-purple-200 transition-colors mb-0.5 line-clamp-1">
                  {n.title}
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 mb-0.5">
                  <span className="flex items-center gap-1">
                    <ClockIcon className="w-2.5 h-2.5" />
                    {new Date(n.created_at).toLocaleDateString()}
                  </span>
                  <span className="px-1 py-0.5 bg-purple-500/20 rounded text-purple-300 text-xs font-semibold">
                    {n.audience}
                  </span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-1">
                  {n.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
