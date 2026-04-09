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
  { to: "/problems", icon: <Code2 size={20} />, label: "Problems" },
  { to: "/blogs", icon: <BookOpen size={20} />, label: "Blog" },
  { to: "/profile", icon: <User size={20} />, label: "Profile" },
  {
    to: "/author",
    icon: <LayoutDashboard size={20} />,
    label: "Author",
    roles: [UserRole.admin, "author" as UserRole],
  },
  {
    to: "/admin",
    icon: <Settings size={20} />,
    label: "Admin",
    roles: [UserRole.admin],
  },
];

export function BottomNav() {
  const { role } = useAuth();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const visibleItems = NAV_ITEMS.filter(
    (item) => !item.roles || item.roles.includes(role),
  );

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border md:hidden"
      data-ocid="bottom-nav"
      aria-label="Main navigation"
    >
      <div className="flex items-stretch h-16 safe-area-inset-bottom">
        {visibleItems.map((item) => {
          const isActive = pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={`bottom-nav-${item.label.toLowerCase()}`}
              className={`
                flex flex-col items-center justify-center flex-1 gap-0.5 text-[10px] font-medium
                transition-smooth min-h-[44px]
                ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}
              `}
            >
              <span
                className={`transition-smooth ${isActive ? "scale-110" : "scale-100"}`}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
