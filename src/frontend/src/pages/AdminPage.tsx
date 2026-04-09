import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  BookOpen,
  FileText,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { createActor } from "../backend";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { UserRoleTable } from "../components/UserRoleTable";
import { UserRole } from "../types";
import type { AdminStats } from "../types";

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: bigint | number;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
}) {
  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}
      >
        <Icon size={22} className="text-primary" />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-foreground">
          {Number(value).toLocaleString()}
        </p>
        <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const { data: stats, isLoading: statsLoading } = useQuery<AdminStats>({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getAdminStats();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 30_000,
  });

  const statCards = [
    {
      label: "Total Users",
      value: stats?.totalUsers ?? 0n,
      icon: Users,
      color: "bg-primary/10",
    },
    {
      label: "Total Problems",
      value: stats?.totalProblems ?? 0n,
      icon: BarChart3,
      color: "bg-accent/10",
    },
    {
      label: "Total Blogs",
      value: stats?.totalBlogs ?? 0n,
      icon: BookOpen,
      color: "bg-secondary",
    },
    {
      label: "Submissions",
      value: stats?.totalSubmissions ?? 0n,
      icon: Send,
      color: "bg-muted",
    },
  ];

  return (
    <div
      className="max-w-5xl mx-auto px-4 py-8 space-y-8"
      data-ocid="admin-dashboard"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <ShieldCheck size={20} className="text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Platform overview and user management
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <section data-ocid="admin-stats">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
          <FileText size={13} />
          Platform Stats
        </h2>
        {statsLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((card) => (
              <StatCard key={card.label} {...card} />
            ))}
          </div>
        )}
      </section>

      {/* User Management */}
      <section data-ocid="admin-users">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
          <Users size={13} />
          User Management
        </h2>
        <UserRoleTable />
      </section>
    </div>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRole={UserRole.admin}>
      <AdminDashboard />
    </ProtectedRoute>
  );
}
