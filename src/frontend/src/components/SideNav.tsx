import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Code2, LayoutDashboard, Settings, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

type NavEntry = {
  to: string;
  icon: React.ReactNode;
  label: string;
  roles?: UserRole[];
};

const NAV_ITEMS: NavEntry[] = [
  { to: "/problems", icon: <Code2 size={18} />, label: "Problems" },
  { to: "/blogs", icon: <BookOpen size={18} />, label: "Blog" },
  { to: "/profile", icon: <User size={18} />, label: "Profile" },
  {
    to: "/author",
    icon: <LayoutDashboard size={18} />,
    label: "Author",
    roles: [UserRole.admin, "author" as UserRole],
  },
  {
    to: "/admin",
    icon: <Settings size={18} />,
    label: "Admin",
    roles: [UserRole.admin],
  },
];

export function SideNav() {
  const { role } = useAuth();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || item.roles.includes(role),
  );

  return (
    <aside
      className="hidden md:flex flex-col w-56 shrink-0 bg-card border-r border-border min-h-full"
      data-ocid="side-nav"
      aria-label="Sidebar navigation"
    >
      <nav className="flex flex-col gap-1 p-3 pt-4">
        {visibleItems.map((item) => {
          const isActive = pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={`side-nav-${item.label.toLowerCase()}`}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-smooth group
                ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }
              `}
            >
              <span
                className={`transition-smooth ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {item.icon}
              </span>
              {item.label}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-3 border-t border-border">
        <p className="text-[10px] text-muted-foreground text-center leading-relaxed">
          ShivTeach CodeHub
        </p>
      </div>
    </aside>
  );
}
