import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  requireAuth?: boolean;
}

export function ProtectedRoute({
  children,
  requiredRole,
  requireAuth = true,
}: ProtectedRouteProps) {
  const { isAuthenticated, login, loginStatus, role, roleLoading } = useAuth();
  const isLoggingIn = loginStatus === "logging-in";

  if (roleLoading) {
    return (
      <div
        className="flex flex-col gap-4 p-6 max-w-lg mx-auto mt-12"
        data-ocid="protected-loading"
      >
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  if (requireAuth && !isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-5 p-8 text-center mt-16"
        data-ocid="protected-unauthenticated"
      >
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
          <ShieldAlert size={28} className="text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-display font-semibold text-foreground mb-1">
            Sign in required
          </h2>
          <p className="text-muted-foreground text-sm">
            You need to sign in with Internet Identity to access this page.
          </p>
        </div>
        <Button
          type="button"
          onClick={login}
          disabled={isLoggingIn}
          data-ocid="protected-login-btn"
        >
          {isLoggingIn ? "Connecting…" : "Sign in with Internet Identity"}
        </Button>
      </div>
    );
  }

  if (
    requiredRole &&
    requiredRole === UserRole.admin &&
    role !== UserRole.admin
  ) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-5 p-8 text-center mt-16"
        data-ocid="protected-unauthorized"
      >
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
          <ShieldAlert size={28} className="text-destructive" />
        </div>
        <div>
          <h2 className="text-xl font-display font-semibold text-foreground mb-1">
            Access denied
          </h2>
          <p className="text-muted-foreground text-sm">
            You don't have the required permissions to view this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
