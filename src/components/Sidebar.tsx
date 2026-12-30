import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ChevronDoubleLeftIcon,
  Bars3Icon,
  PencilIcon,
} from "@heroicons/react/24/outline";

type IconComp = (props: { className?: string }) => JSX.Element;

export type SidebarItem = {
  id: string;
  label: string;
  icon?: IconComp;
  active?: boolean;
  onClick?: () => void;
  href?: string;
};

export type SidebarGroup = {
  title?: string;
  items: SidebarItem[];
};

export default function Sidebar({
  expanded,
  setExpanded,
  groups,
  user,
  onProfileClick,
}: {
  expanded: boolean;
  setExpanded: (v: boolean) => void;
  groups: SidebarGroup[];
  user?: {
    name: string;
    role?: string;
    avatarUrl?: string;
    position?: string;
    committee_position?: string;
  };
  onProfileClick?: () => void;
}) {
  const sidebarRef = useRef<HTMLElement>(null);

  // Keyboard shortcut: Ctrl/Cmd + B to toggle sidebar
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select"))
      ) {
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "b") {
        e.preventDefault();
        setExpanded(!expanded);
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [expanded, setExpanded]);

  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;
    let startedInsideSidebar = false;
    let trackingTouch = false;

    const handleTouchStart = (event: TouchEvent) => {
      if (
        !window.matchMedia("(max-width: 767px)").matches ||
        event.touches.length !== 1
      ) {
        trackingTouch = false;
        return;
      }

      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      startedInsideSidebar =
        event.target instanceof Node &&
        Boolean(sidebarRef.current?.contains(event.target));
      trackingTouch = true;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (!trackingTouch) return;
      trackingTouch = false;

      if (
        !window.matchMedia("(max-width: 767px)").matches ||
        event.changedTouches.length !== 1
      ) {
        return;
      }

      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      if (Math.abs(deltaX) < 72 || Math.abs(deltaY) > 80) return;

      if (
        !expanded &&
        touchStartX >= window.innerWidth - 28 &&
        deltaX < 0
      ) {
        setExpanded(true);
      } else if (expanded && startedInsideSidebar && deltaX > 0) {
        setExpanded(false);
      }
    };

    const resetTracking = () => {
      trackingTouch = false;
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("touchcancel", resetTracking, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("touchcancel", resetTracking);
    };
  }, [expanded, setExpanded]);

  const position = user?.position || user?.committee_position;
  const roleLabel =
    position && (user?.role === "ADMIN" || user?.role === "MEMBER")
      ? position
      : (user?.role || "Member").toLowerCase();

  return (
    <aside
      ref={sidebarRef}
      aria-label="Dashboard sidebar"
      className={`fixed left-0 right-auto top-20 h-[calc(100dvh-5rem)] bg-slate-900 border-r border-white/10 z-40 overflow-hidden shadow-xl shadow-black/20
      transition-[transform,visibility] duration-300 ease-in-out motion-reduce:transition-none transform md:transition-all md:duration-200 md:transform-none md:sticky md:self-start md:shrink-0
      ${expanded ? "translate-x-0 w-64 visible" : "-translate-x-full w-64 invisible md:visible"}
      md:translate-x-0 ${expanded ? "md:w-64" : "md:w-20"}`}
    >
      <div className="h-full flex flex-col">
        <div className={`shrink-0 border-b border-white/10 p-3 flex items-center gap-1 ${
          expanded ? "flex-row" : "flex-col"
        }`}>
        {user && (
            <button
              type="button"
              onClick={onProfileClick}
              disabled={!onProfileClick}
              aria-label={`Edit profile for ${user.name || "User"}`}
              title={expanded ? "Edit profile" : `${user.name || "User"} - Edit profile`}
              className={`flex min-w-0 items-center rounded-xl p-2 text-left transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-default disabled:hover:bg-transparent ${
                expanded ? "flex-1 gap-3" : "w-full justify-center"
              }`}
            >
              {user.avatarUrl ? (
                <div
                  className={`${
                    expanded ? "w-10 h-10" : "w-9 h-9"
                  } rounded-full overflow-hidden border border-blue-400/30 flex-shrink-0`}
                >
                  <Image
                    src={
                      user.avatarUrl.startsWith("http")
                        ? user.avatarUrl
                        : `${process.env.NEXT_PUBLIC_BACKEND_URL || ""}${
                            user.avatarUrl
                          }`
                    }
                    alt={user.name || "User"}
                    width={expanded ? 40 : 36}
                    height={expanded ? 40 : 36}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div
                  className={`${
                    expanded ? "w-10 h-10" : "w-9 h-9"
                  } shrink-0 rounded-full bg-blue-500/15 text-blue-300 flex items-center justify-center border border-blue-400/20`}
                >
                  <span
                    className={`${
                      expanded ? "text-lg" : "text-base"
                    } font-bold`}
                  >
                    {(user.name || "?").trim().charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              {expanded && (
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-semibold truncate">
                    {user.name}
                  </div>
                  <div className="inline-block max-w-full rounded-md bg-blue-400/10 px-2 py-1 text-xs text-blue-300 font-medium mt-1 capitalize truncate" title={roleLabel}>
                    {roleLabel}
                  </div>
                </div>
              )}
              {expanded && onProfileClick && (
                <PencilIcon className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
              )}
            </button>
        )}
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-label={`${expanded ? "Collapse" : "Expand"} dashboard sidebar`}
            aria-expanded={expanded}
            aria-controls="dashboard-sidebar-navigation"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            title={`${expanded ? "Collapse" : "Expand"} sidebar (Ctrl/Cmd + B)`}
          >
            {expanded ? (
              <ChevronDoubleLeftIcon className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Bars3Icon className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Menu Items */}
        <nav
          id="dashboard-sidebar-navigation"
          aria-label="Dashboard sections"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-3 py-4"
        >
          {groups.map((g, gi) => (
            <div key={gi} className="mb-5">
              {expanded && g.title && (
                <div className="text-[10px] uppercase tracking-widest font-semibold text-slate-500 px-3 mb-2">
                  {g.title}
                </div>
              )}
              <div className="space-y-1">
                {g.items.map((it) => {
                  const Icon = it.icon;
                  const active = it.active;
                  return (
                    <button
                      type="button"
                      key={it.id}
                      onClick={it.onClick}
                      aria-label={it.label}
                      aria-current={active ? "page" : undefined}
                      title={expanded ? undefined : it.label}
                      className={`relative w-full min-h-11 flex items-center border ${
                        expanded ? "gap-3 px-3" : "justify-center px-2"
                      } py-2.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        active
                          ? "bg-blue-500/10 text-blue-300 border-blue-400/20"
                          : "border-transparent text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {Icon ? (
                        <Icon
                          className="w-5 h-5 shrink-0"
                        />
                      ) : (
                        <span className="w-5 h-5 shrink-0" />
                      )}
                      {expanded && (
                        <span className="text-sm font-medium text-left leading-5">{it.label}</span>
                      )}
                    </button>
                  );
                })}
              </div>
              {!expanded && gi < groups.length - 1 && (
                <div className="my-4 mx-auto w-8 h-px bg-white/10" />
              )}
            </div>
          ))}
        </nav>

        {/* Keyboard Shortcut Hint */}
        {expanded && (
          <div className="hidden shrink-0 border-t border-white/10 px-5 py-4 md:block">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Toggle sidebar</span>
              <kbd className="rounded-md border border-white/10 bg-white/5 px-2 py-1 font-sans text-[10px]">
                Ctrl/Cmd + B
              </kbd>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
