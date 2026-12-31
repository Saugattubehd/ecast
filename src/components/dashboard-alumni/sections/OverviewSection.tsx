import type { ReactNode } from "react";
import {
  ArchiveBoxIcon,
  ClockIcon,
  DocumentTextIcon,
  PencilSquareIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import AnalyticsOverview from "@/components/dashboard-member/sections/AnalyticsOverview";
import {
  OverviewActivity,
  OverviewHeader,
  OverviewQuickActions,
  OverviewStatGrid,
  overviewPanel,
  type OverviewAction,
  type OverviewStat,
} from "@/components/dashboard-member/sections/OverviewParts";

interface OverviewSectionProps {
  blogs: any[];
  research?: any[];
  onNavigate: (section: string) => void;
}

const statusChip: Record<string, string> = {
  APPROVED: "bg-green-500/20 text-green-400 border border-green-500/30",
  PENDING: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
};
const rejectedChip = "bg-red-500/20 text-red-400 border border-red-500/30";

function StatusPanel({ title, stat }: { title: string; stat: OverviewStat }) {
  const { icon: Icon, total, approved, pending, rejected = 0 } = stat;
  const rows = [
    { label: "Approved", value: approved, bar: "bg-emerald-400", text: "text-emerald-300" },
    { label: "Pending", value: pending, bar: "bg-amber-400", text: "text-amber-300" },
    ...(rejected > 0
      ? [{ label: "Rejected", value: rejected, bar: "bg-red-400", text: "text-red-300" }]
      : []),
  ];
  return (
    <div className={overviewPanel}>
      <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
        <Icon className="w-4 h-4 text-slate-400" />
        {title}
      </h3>
      <div className="space-y-3">
        {rows.map(({ label, value, bar, text }) => (
          <div key={label}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">{label}</span>
              <span className={`font-semibold ${text}`}>{value}</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-900/60">
              <div
                className={`h-full rounded-full transition-all duration-500 ${bar}`}
                style={{ width: `${total > 0 ? (value / total) * 100 : 0}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentItems({
  title,
  icon,
  items,
  moreLabel,
  describe,
  onOpen,
}: {
  title: string;
  icon: ReactNode;
  items: any[];
  moreLabel: string;
  describe: (item: any) => string;
  onOpen: () => void;
}) {
  if (items.length === 0) return null;
  return (
    <div className={overviewPanel}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          {icon}
          {title}
        </h3>
        <button
          type="button"
          onClick={onOpen}
          className="text-xs text-indigo-300 hover:text-indigo-200 font-medium hover:underline"
        >
          View all →
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.slice(0, 3).map((item: any) => (
          <button
            key={item.id}
            type="button"
            onClick={onOpen}
            className="min-w-0 rounded-lg border border-slate-700 bg-slate-900/30 p-3 text-left transition-colors hover:border-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span
              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                statusChip[item.status] || rejectedChip
              }`}
            >
              {item.status}
            </span>
            <span className="mt-2 block text-sm font-semibold text-slate-100 line-clamp-2">
              {item.title}
            </span>
            <span className="mt-1 block text-xs text-slate-400 line-clamp-1">
              {describe(item)}
            </span>
            <span className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <ClockIcon className="w-3 h-3" />
              {new Date(item.created_at).toLocaleDateString()}
            </span>
          </button>
        ))}
      </div>
      {items.length > 3 && (
        <div className="text-center pt-3">
          <button
            type="button"
            onClick={onOpen}
            className="text-xs text-slate-400 hover:text-slate-300"
          >
            +{items.length - 3} more {moreLabel}
          </button>
        </div>
      )}
    </div>
  );
}

export default function OverviewSection({
  blogs,
  research = [],
  onNavigate,
}: OverviewSectionProps) {
  const count = (items: any[], status: string) =>
    items.filter((item: any) => item.status === status).length;

  const stats: OverviewStat[] = [
    {
      name: "Blogs",
      label: "My Blogs",
      section: "blog",
      icon: PencilSquareIcon,
      total: blogs.length,
      pending: count(blogs, "PENDING"),
      approved: count(blogs, "APPROVED"),
      rejected: count(blogs, "REJECTED"),
      color: "bg-rose-500",
      badge: "bg-rose-500/20 text-rose-300",
    },
    {
      name: "Research",
      label: "My Research",
      section: "research",
      icon: ArchiveBoxIcon,
      total: research.length,
      pending: count(research, "PENDING"),
      approved: count(research, "APPROVED"),
      rejected: count(research, "REJECTED"),
      color: "bg-amber-500",
      badge: "bg-amber-500/20 text-amber-300",
    },
  ];
  const actions: OverviewAction[] = [
    { label: "Write Blog", section: "blog", color: "bg-rose-700 hover:bg-rose-600" },
    { label: "Submit Research", section: "research", color: "bg-amber-700 hover:bg-amber-600" },
  ];

  return (
    <div className="space-y-5 animate-fade-in max-w-7xl mx-auto text-slate-100">
      <OverviewHeader badge="Alumni" />
      <OverviewStatGrid stats={stats} onNavigate={onNavigate} />

      <div className="grid lg:grid-cols-2 gap-5 items-stretch">
        <div className="flex min-w-0 flex-col gap-5">
          <OverviewQuickActions actions={actions} onNavigate={onNavigate} />
          <div className="grid sm:grid-cols-2 gap-5">
            <StatusPanel title="Blog Status" stat={stats[0]} />
            <StatusPanel title="Research Status" stat={stats[1]} />
          </div>
          <OverviewActivity stats={stats} />
        </div>

        <AnalyticsOverview blogs={blogs} />
      </div>

      <RecentItems
        title="Recent Blogs"
        icon={<PencilSquareIcon className="w-4 h-4 text-rose-400" />}
        items={blogs}
        moreLabel="blogs"
        describe={(blog) => blog.description}
        onOpen={() => onNavigate("blog")}
      />
      <RecentItems
        title="Recent Research"
        icon={<ArchiveBoxIcon className="w-4 h-4 text-amber-400" />}
        items={research}
        moreLabel="papers"
        describe={(paper) => paper.domain || "Research Paper"}
        onOpen={() => onNavigate("research")}
      />

      {blogs.length === 0 && (
        <div className={`${overviewPanel} py-10 text-center`}>
          <DocumentTextIcon className="w-14 h-14 mx-auto mb-4 text-slate-500" />
          <h3 className="text-base font-semibold mb-1">No Blogs Yet</h3>
          <p className="text-xs text-slate-400 mb-4">
            Start sharing your knowledge and experiences with the community!
          </p>
          <button
            type="button"
            onClick={() => onNavigate("blog")}
            className="inline-flex items-center gap-2 rounded-md bg-rose-700 hover:bg-rose-600 px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            Write Your First Blog
          </button>
        </div>
      )}
    </div>
  );
}
