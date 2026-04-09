import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const { isAuthenticated, login, logout, role, roleLoading } = useAuth();
  const { loginStatus } = useInternetIdentity();
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <header
      className="sticky top-0 z-40 bg-card border-b border-border shadow-card"
      data-ocid="app-header"
    >
      <div className="flex items-center justify-between h-14 px-4 md:px-6 max-w-screen-2xl mx-auto">
        {/* Logo */}
        <Link
          to="/problems"
          className="flex items-center gap-2.5 font-display font-semibold text-foreground transition-smooth hover:opacity-80"
          data-ocid="header-logo"
        >
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-bold">
              ST
            </span>
          </div>
          <span className="hidden sm:block text-sm">ShivTeach CodeHub</span>
          <span className="block sm:hidden text-sm">CodeHub</span>
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />

          {isAuthenticated && !roleLoading && (
            <div className="hidden md:flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-full">
              <User size={12} />
              <span className="capitalize">{role}</span>
            </div>
          )}

          {isAuthenticated ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="gap-1.5 text-muted-foreground hover:text-foreground"
              data-ocid="header-logout-btn"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              className="gap-1.5"
              data-ocid="header-login-btn"
            >
              <LogIn size={15} />
              <span>{isLoggingIn ? "Connecting…" : "Sign in"}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
