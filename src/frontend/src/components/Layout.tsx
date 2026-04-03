import { ScrollArea } from "@/components/ui/scroll-area";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  BookOpen,
  LayoutDashboard,
  PlusCircle,
  UserCircle,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const navItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard", exact: true },
  { path: "/patients", icon: Users, label: "Patients", exact: false },
  {
    path: "/sessions/new",
    icon: PlusCircle,
    label: "New Session",
    exact: false,
  },
  {
    path: "/reference",
    icon: BookOpen,
    label: "Reference Library",
    exact: false,
  },
  { path: "/profile", icon: UserCircle, label: "Profile", exact: false },
];

export default function Layout() {
  const { location } = useRouterState();

  const isActive = (path: string, exact: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar flex flex-col border-r border-sidebar-border flex-shrink-0">
        {/* Logo */}
        <div className="p-5 border-b border-sidebar-border">
          <div className="flex items-center gap-2 mb-1">
            <Activity className="h-5 w-5 text-primary" />
            <h1 className="font-display text-base text-primary font-bold tracking-wide">
              Quantum Wellness
            </h1>
          </div>
          <p className="text-xs text-muted-foreground ml-7">
            Bio-Photonic Platform
          </p>
        </div>

        {/* Nav */}
        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-1">
            {navItems.map(({ path, icon: Icon, label, exact }) => {
              const active = isActive(path, exact);
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-150 ${
                    active
                      ? "bg-primary/15 text-primary font-medium border border-primary/25"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border border-transparent"
                  }`}
                  data-ocid={`nav.${label.toLowerCase().replace(/\s+/g, "_")}.link`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 w-0.5 h-6 bg-primary rounded-r-full"
                    />
                  )}
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 px-3 py-3 rounded-md bg-accent/20 border border-accent/30">
            <p className="text-xs text-accent-foreground font-medium mb-1">
              Active Modalities
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              PMA · Laser · Thermal · Acupuncture · TCM
            </p>
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
