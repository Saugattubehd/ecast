import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import Logo from "../../public/assets/ecast-logo.png";
import {
  ChevronDownIcon,
  ArrowRightOnRectangleIcon,
  RectangleStackIcon,
  UserGroupIcon,
  AcademicCapIcon,
  StarIcon,
  PhotoIcon,
  CodeBracketIcon,
  InformationCircleIcon,
  UsersIcon,
  EnvelopeIcon,
  BeakerIcon,
  NewspaperIcon,
  ArchiveBoxIcon,
} from "@heroicons/react/24/outline";

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [me, setMe] = useState<any>(null);
  const userButtonRef = React.useRef<HTMLButtonElement>(null);
  const router = useRouter();

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const u = localStorage.getItem("user");
      if (u) setMe(JSON.parse(u));
    } catch {}
  }, [router.pathname]);

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".user-dropdown-container")) {
        setUserOpen(false);
      }
      if (!target.closest(".nav-dropdown-container")) {
        setOpenMenu(null);
      }
    };
    if (userOpen || openMenu) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [userOpen, openMenu]);

  React.useEffect(() => {
    setOpenMenu(null);
    setUserOpen(false);
    setIsMenuOpen(false);
  }, [router.pathname]);

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    setMe(null);
    setUserOpen(false);
    setIsMenuOpen(false);
    router.push("/");
  };

  const getRoleDisplay = (role: string) => {
    const roleMap: { [key: string]: string } = {
      ADMIN: "Administrator",
      AMBASSADOR: "Ambassador",
      ALUMNI: "Alumni",
      MEMBER: "Member",
    };
    return roleMap[role] || role;
  };

  const roleLabel = () => {
    if (!me) return "";
    const pos = me?.committee_position || me?.committee?.position;
    const role = me?.role;
    return pos && (role === "ADMIN" || role === "MEMBER")
      ? pos
      : getRoleDisplay(role);
  };

  // The dashboard sidebar already shows the name and role, so the navbar stays compact there.
  const compactAccount = router.pathname === "/me";

  return (
    <nav className="sticky top-0 left-0 z-50 w-full bg-slate-900/95 backdrop-filter backdrop-blur-xl border-b border-white/10 shadow-2xl">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="relative w-full px-6 h-20 flex items-center justify-between">
        {/* Logo Section - Forced Left */}
        <div className="flex items-center flex-shrink-0">
          <Link href="/" onClick={closeMenu}>
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full group-hover:bg-blue-400/30 transition-all duration-300"></div>
                <Image
                  src={Logo}
                  alt="Logo"
                  className="relative h-14 w-14 transition-transform group-hover:scale-110 group-hover:rotate-6 duration-300"
                />
              </div>
              <div>
                <span className="text-white text-3xl font-black tracking-tight group-hover:text-blue-400 transition-colors duration-300">
                  ECAST
                </span>
                <p className="text-xs text-blue-400/80 font-medium -mt-1">
                  Thapathali Campus
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Desktop Menu - All Options Visible & Right Aligned */}
        <div className="hidden lg:flex items-center text-white gap-1 ml-auto">
          <NavDropdown
            id="about"
            label="About"
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            currentRoute={router.pathname}
            items={[
              { href: "/about", label: "About Us", icon: InformationCircleIcon },
              { href: "/committee", label: "Committee", icon: UsersIcon },
              { href: "/contact-us", label: "Contact", icon: EnvelopeIcon },
            ]}
          />
          <Navlink
            to="/ourevents"
            onClick={closeMenu}
            currentRoute={router.pathname}
          >
            Events
          </Navlink>
          <Navlink
            to="/notices"
            onClick={closeMenu}
            currentRoute={router.pathname}
          >
            Notices
          </Navlink>
          <NavDropdown
            id="resources"
            label="Resources"
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            currentRoute={router.pathname}
            items={[
              { href: "/research", label: "Research", icon: BeakerIcon },
              { href: "/projects", label: "Projects", icon: CodeBracketIcon },
              { href: "/blogs", label: "Blogs", icon: NewspaperIcon },
              { href: "/gallery", label: "Gallery", icon: PhotoIcon },
              { href: "/lag", label: "LAG", icon: ArchiveBoxIcon },
            ]}
          />
          <NavDropdown
            id="community"
            label="Community"
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            currentRoute={router.pathname}
            items={[
              { href: "/alumni", label: "Alumni", icon: AcademicCapIcon },
              { href: "/ambassadors", label: "Ambassadors", icon: StarIcon },
            ]}
          />
          <div
            className="relative ml-3 user-dropdown-container"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setUserOpen(false);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && userOpen) {
                event.preventDefault();
                event.stopPropagation();
                setUserOpen(false);
                userButtonRef.current?.focus();
              }
            }}
          >
            {me ? (
              <>
                <button
                  ref={userButtonRef}
                  type="button"
                  id="account-menu-toggle"
                  aria-label={`Account options for ${me.full_name || me.username || "User"}`}
                  title={compactAccount ? me.full_name || me.username : undefined}
                  aria-expanded={userOpen}
                  aria-controls={userOpen ? "account-menu-panel" : undefined}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenu(null);
                    setUserOpen((v) => !v);
                  }}
                  className={`flex items-center border py-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                    compactAccount ? "gap-2 px-2" : "gap-3 px-3 w-60"
                  } ${
                    userOpen
                      ? "bg-blue-500/10 border-blue-400/40"
                      : "bg-white/5 hover:bg-white/10 border-white/10 hover:border-blue-400/40"
                  }`}
                >
                  {me.user_photo || me.committee_member_photo ? (
                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-blue-400 flex-shrink-0 ring-2 ring-blue-400/20">
                      <Image
                        src={
                          (
                            me.user_photo || me.committee_member_photo
                          ).startsWith("http")
                            ? me.user_photo || me.committee_member_photo
                            : `${process.env.NEXT_PUBLIC_BACKEND_URL || ""}${
                                me.user_photo || me.committee_member_photo
                              }`
                        }
                        alt={me.full_name || me.username || "User"}
                        width={36}
                        height={36}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <span className="w-9 h-9 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center text-sm font-bold border-2 border-blue-400 ring-2 ring-blue-400/20">
                      {(me.full_name || me.username || "?")
                        .trim()
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                  )}
                  {!compactAccount && (
                    <div className="flex-1 text-left min-w-0">
                      <div className="text-sm font-semibold text-white truncate">
                        {me.full_name || me.username}
                      </div>
                      {roleLabel() && (
                        <div className="text-xs text-blue-400 truncate">
                          {roleLabel()}
                        </div>
                      )}
                    </div>
                  )}
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform flex-shrink-0 text-gray-400 ${
                      userOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {userOpen && (
                  <div
                    id="account-menu-panel"
                    role="region"
                    aria-labelledby="account-menu-toggle"
                    className={`absolute top-full mt-2 max-h-[calc(100dvh-7rem)] overflow-y-auto bg-slate-900/95 backdrop-filter backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/40 z-50 ${
                      compactAccount ? "right-0 w-60" : "inset-x-0 w-full"
                    }`}
                  >
                    {/* User Info Header */}
                    <div className="px-5 py-5 border-b border-white/10">
                      <p className="mb-3 text-xs font-medium uppercase tracking-widest text-slate-400">
                        Signed in as
                      </p>
                      <div className="flex items-center gap-4 mb-2">
                        {me.user_photo || me.committee_member_photo ? (
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-blue-400/40 flex-shrink-0">
                            <Image
                              src={
                                (
                                  me.user_photo || me.committee_member_photo
                                ).startsWith("http")
                                  ? me.user_photo || me.committee_member_photo
                                  : `${
                                      process.env.NEXT_PUBLIC_BACKEND_URL || ""
                                    }${
                                      me.user_photo || me.committee_member_photo
                                    }`
                              }
                              alt={me.full_name || me.username || "User"}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <span className="w-12 h-12 flex-shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center text-lg font-bold">
                            {(me.full_name || me.username || "?")
                              .trim()
                              .charAt(0)
                              .toUpperCase()}
                          </span>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-base font-bold text-white truncate">
                            {me.full_name || me.username}
                          </div>
                          <div className="inline-block max-w-full break-words rounded-md bg-blue-400/10 px-2 py-1 text-xs text-blue-300 font-medium mt-1">
                            {roleLabel()}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-slate-400 break-all">
                        {me.email || me.username}
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="p-2">
                      <Link
                        href="/me"
                        onClick={() => setUserOpen(false)}
                        aria-current={router.pathname === "/me" ? "page" : undefined}
                        className={`group flex items-center gap-3 px-3 py-3 rounded-xl transition-colors text-slate-200 hover:text-white hover:bg-blue-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400 ${
                          router.pathname === "/me" ? "bg-blue-500/10" : ""
                        }`}
                      >
                        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                          <RectangleStackIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <span className="block text-sm font-semibold">Dashboard</span>
                          <span className="block mt-0.5 text-xs text-slate-400">
                            Manage your account and activity
                          </span>
                        </div>
                      </Link>
                    </div>

                    {/* Logout Button */}
                    <div className="border-t border-white/10 p-2">
                      <button
                        type="button"
                        onClick={logout}
                        className="w-full group flex items-center gap-3 px-3 py-3 hover:bg-red-500/10 rounded-xl transition-colors text-red-400 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-400"
                      >
                        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-red-500/20 transition-colors">
                          <ArrowRightOnRectangleIcon className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-medium">Log out</span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <Link
                href="/login"
                className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="lg:hidden flex items-center justify-center w-12 h-12 mr-4 text-white hover:text-blue-400 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-lg"
          onClick={handleMenuToggle}
        >
          <svg
            className={`h-7 w-7 transition-transform duration-300 ease-out ${
              isMenuOpen ? "rotate-90" : "rotate-0"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu (always mounted so open/close can animate) */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`lg:hidden fixed top-20 left-0 text-left text-white backdrop-blur-xl bg-slate-950/90 w-full h-[calc(100vh-5rem)] p-6 overflow-y-auto transition-all duration-300 ease-out ${
          isMenuOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-4 invisible pointer-events-none"
        }`}
      >
          <div className="space-y-1 max-w-md mx-auto">
            <Reveal open={isMenuOpen} index={0}>
            <MobileNavLink
              to="/ourevents"
              onClick={closeMenu}
              currentRoute={router.pathname}
            >
              Events
            </MobileNavLink>
            </Reveal>
            <Reveal open={isMenuOpen} index={1}>
            <MobileNavLink
              to="/notices"
              onClick={closeMenu}
              currentRoute={router.pathname}
            >
              Notices
            </MobileNavLink>
            </Reveal>
            {(
              [
                ["about", "About"],
                ["resources", "Resources"],
                ["community", "Community"],
              ] as const
            ).map(([id, label], i) => (
              <Reveal key={id} open={isMenuOpen} index={i + 2}>
                <MobileAccordion
                  label={label}
                  items={NAV_GROUPS[id]}
                  currentRoute={router.pathname}
                  onNavigate={closeMenu}
                />
              </Reveal>
            ))}

            {/* Mobile Login/User */}
            <Reveal open={isMenuOpen} index={5}>
            {me ? (
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="mb-3 px-1 text-xs font-medium uppercase tracking-widest text-slate-400">
                  Your account
                </p>
                <Link
                  href="/me"
                  onClick={closeMenu}
                  className="block px-4 py-4 bg-white/5 hover:bg-blue-500/10 border border-white/10 rounded-xl mb-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <div className="flex items-center gap-3">
                    {me.user_photo || me.committee_member_photo ? (
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-400">
                        <Image
                          src={
                            (
                              me.user_photo || me.committee_member_photo
                            ).startsWith("http")
                              ? me.user_photo || me.committee_member_photo
                              : `${process.env.NEXT_PUBLIC_BACKEND_URL || ""}${
                                  me.user_photo || me.committee_member_photo
                                }`
                          }
                          alt={me.full_name || me.username || "User"}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <span className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center text-base font-bold">
                        {(me.full_name || me.username || "?")
                          .trim()
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">
                        {me.full_name || me.username}
                      </div>
                      <div className="text-xs text-blue-400 break-words">{roleLabel()}</div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-sm text-blue-300">
                    <RectangleStackIcon className="w-4 h-4" />
                    Open dashboard
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="w-full px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-colors flex items-center gap-2 justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  Log Out
                </button>
              </div>
            ) : (
              <div className="mt-6 pt-6 border-t border-white/10">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="block px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-300 text-center font-semibold active:scale-95"
                >
                  Login
                </Link>
              </div>
            )}
            </Reveal>
          </div>
      </div>
    </nav>
  );
};

// Staggered fade/slide-in for drawer items; delay applies only when opening
const Reveal: React.FC<{
  open: boolean;
  index: number;
  children: React.ReactNode;
}> = ({ open, index, children }) => (
  <div
    style={{ transitionDelay: open ? `${100 + index * 60}ms` : "0ms" }}
    className={`transition-all duration-500 ease-out ${
      open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
    }`}
  >
    {children}
  </div>
);

const NAV_GROUPS = {
  about: [
    { href: "/about", label: "About Us", icon: InformationCircleIcon },
    { href: "/committee", label: "Committee", icon: UsersIcon },
    { href: "/contact-us", label: "Contact", icon: EnvelopeIcon },
  ],
  resources: [
    { href: "/research", label: "Research", icon: BeakerIcon },
    { href: "/projects", label: "Projects", icon: CodeBracketIcon },
    { href: "/blogs", label: "Blogs", icon: NewspaperIcon },
    { href: "/gallery", label: "Gallery", icon: PhotoIcon },
    { href: "/lag", label: "LAG", icon: ArchiveBoxIcon },
  ],
  community: [
    { href: "/alumni", label: "Alumni", icon: AcademicCapIcon },
    { href: "/ambassadors", label: "Ambassadors", icon: StarIcon },
  ],
};

// Mobile accordion: smooth height animation via grid-rows transition
const MobileAccordion: React.FC<{
  label: string;
  items: { href: string; label: string }[];
  currentRoute: string;
  onNavigate: () => void;
}> = ({ label, items, currentRoute, onNavigate }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-all duration-300"
      >
        <span className={open ? "text-blue-400 font-semibold" : ""}>{label}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-300 ${
            open ? "rotate-180 text-blue-400" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="ml-4 pl-2 border-l border-white/10">
            {items.map((item) => (
              <MobileNavLink
                key={item.href}
                to={item.href}
                onClick={onNavigate}
                currentRoute={currentRoute}
              >
                {item.label}
              </MobileNavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Animated Desktop Dropdown (opens on hover and click, always mounted for transitions)
interface NavDropdownProps {
  id: string;
  label: string;
  openMenu: string | null;
  setOpenMenu: (id: string | null) => void;
  currentRoute: string;
  items: {
    href: string;
    label: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }[];
}

const NavDropdown: React.FC<NavDropdownProps> = ({
  id,
  label,
  openMenu,
  setOpenMenu,
  currentRoute,
  items,
}) => {
  const open = openMenu === id;
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const isActive = items.some((i) => currentRoute.startsWith(i.href));

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const handleEnter = () => {
    cancelClose();
    setOpenMenu(id);
  };
  const handleLeave = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  };

  return (
    <div
      className="relative nav-dropdown-container"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpenMenu(open ? null : id);
        }}
        className={`px-3 py-2 font-semibold text-sm uppercase tracking-wide transition-all duration-300 flex items-center gap-1.5 rounded-lg ${
          isActive || open
            ? "text-blue-400 bg-blue-500/10"
            : "text-white hover:text-blue-400 hover:bg-white/5"
        }`}
      >
        {label}
        <ChevronDownIcon
          className={`w-4 h-4 transition-transform duration-300 ease-out ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        role="menu"
        className={`absolute top-full left-0 pt-3 w-60 z-50 origin-top-left transition-all duration-200 ease-out ${
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
            : "opacity-0 -translate-y-2 scale-95 pointer-events-none invisible"
        }`}
      >
        <div className="bg-slate-800/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden">
          <div className="p-1.5">
            {items.map(({ href, label: itemLabel, icon: Icon }, idx) => {
              const active = currentRoute === href;
              return (
                <Link
                  key={href}
                  href={href}
                  role="menuitem"
                  onClick={() => setOpenMenu(null)}
                  style={{
                    transitionDelay: open ? `${idx * 40}ms` : "0ms",
                  }}
                  className={`group flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-all duration-300 ${
                    open
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-2"
                  } ${
                    active
                      ? "bg-blue-500/15 text-blue-400"
                      : "text-gray-300 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-blue-600/10 hover:text-blue-400 hover:translate-x-1"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{itemLabel}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// Desktop Navlink Component
interface NavlinkProps {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
  currentRoute: string;
}

const Navlink: React.FC<NavlinkProps> = ({
  to,
  children,
  onClick,
  currentRoute,
}) => {
  const isActive = currentRoute === to;

  return (
    <Link href={to} onClick={onClick}>
      <div
        className={`px-3 py-2 font-semibold text-sm uppercase tracking-wide transition-all duration-300 rounded-lg relative ${
          isActive
            ? "text-blue-400 bg-blue-500/10"
            : "text-white hover:text-blue-400 hover:bg-white/5"
        }`}
      >
        {children}
        {isActive && (
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-blue-400 rounded-full"></span>
        )}
      </div>
    </Link>
  );
};

// Mobile Navlink Component
interface MobileNavLinkProps {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
  currentRoute: string;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({
  to,
  children,
  onClick,
  currentRoute,
}) => {
  const isActive = currentRoute === to;

  return (
    <Link href={to} onClick={onClick}>
      <div
        className={`px-4 py-3 rounded-lg transition-all duration-300 ${
          isActive
            ? "bg-blue-500/20 text-blue-400 font-semibold border-l-4 border-blue-400"
            : "text-gray-300 hover:bg-white/5 hover:text-white hover:border-l-4 hover:border-white/20"
        }`}
      >
        {children}
      </div>
    </Link>
  );
};

export default NavBar;
