import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, Crown, Pen, User } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import type { UserWithRole } from "../types";

const ROLE_OPTIONS = ["admin", "author", "user"] as const;
type EditableRole = (typeof ROLE_OPTIONS)[number];

function roleBadgeClass(role: string) {
  switch (role) {
    case "admin":
      return "bg-primary/10 text-primary border-primary/20";
    case "author":
      return "bg-accent/10 text-accent-foreground border-accent/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

function RoleIcon({ role }: { role: string }) {
  if (role === "admin")
    return <Crown size={12} className="mr-1 text-primary" />;
  if (role === "author")
    return <Pen size={12} className="mr-1 text-accent-foreground" />;
  return <User size={12} className="mr-1 text-muted-foreground" />;
}

function formatDate(ts: bigint) {
  const ms = Number(ts / 1_000_000n);
  if (ms === 0) return "—";
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function UserRow({ user }: { user: UserWithRole }) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [selectedRole, setSelectedRole] = useState<EditableRole>(
    (user.role as EditableRole) ?? "user",
  );
  const isDirty = selectedRole !== user.role;

  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      await actor.changeUserRole(user.id, selectedRole);
    },
    onSuccess: () => {
      toast.success(
        <span className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-primary" />
          Role updated to <strong>{selectedRole}</strong> for{" "}
          {user.name || "user"}
        </span>,
      );
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
    onError: () => {
      toast.error(
        <span className="flex items-center gap-2">
          <AlertCircle size={15} className="text-destructive" />
          Failed to update role. Please try again.
        </span>,
      );
    },
  });

  const shortId = `${user.id.toText().slice(0, 10)}…`;

  return (
    <tr
      className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors"
      data-ocid="user-row"
    >
      {/* Name + ID */}
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-primary">
              {(user.name || "?").charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate text-sm">
              {user.name || "Unnamed User"}
            </p>
            <p className="text-xs text-muted-foreground font-mono truncate">
              {shortId}
            </p>
          </div>
        </div>
      </td>

      {/* Current Role Badge */}
      <td className="py-4 px-4 hidden sm:table-cell">
        <Badge
          variant="outline"
          className={`text-xs flex items-center w-fit rounded-full px-2 py-0.5 ${roleBadgeClass(user.role)}`}
        >
          <RoleIcon role={user.role} />
          {user.role}
        </Badge>
      </td>

      {/* Join Date */}
      <td className="py-4 px-4 hidden md:table-cell">
        <span className="text-sm text-muted-foreground">
          {formatDate(user.joinedAt)}
        </span>
      </td>

      {/* Role Dropdown */}
      <td className="py-4 px-4">
        <Select
          value={selectedRole}
          onValueChange={(v) => setSelectedRole(v as EditableRole)}
        >
          <SelectTrigger
            className="w-[110px] h-8 text-xs rounded-lg border-input"
            data-ocid="role-select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROLE_OPTIONS.map((r) => (
              <SelectItem key={r} value={r} className="text-xs">
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </td>

      {/* Save Button */}
      <td className="py-4 px-4 text-right">
        <Button
          type="button"
          size="sm"
          variant={isDirty ? "default" : "ghost"}
          disabled={!isDirty || mutation.isPending}
          onClick={() => mutation.mutate()}
          className="h-8 text-xs rounded-lg transition-all"
          data-ocid="save-role-btn"
        >
          {mutation.isPending ? "Saving…" : "Save"}
        </Button>
      </td>
    </tr>
  );
}

export function UserRoleTable() {
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const { data: users, isLoading } = useQuery<UserWithRole[]>({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllUsers();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 30_000,
  });

  if (isLoading) {
    return (
      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
        <div className="p-4 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="w-9 h-9 rounded-full shrink-0" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 w-20 hidden sm:block" />
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-8 w-14" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div
        className="bg-card rounded-2xl border border-border p-12 text-center shadow-sm"
        data-ocid="users-empty"
      >
        <div className="w-14 h-14 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4">
          <User size={24} className="text-muted-foreground" />
        </div>
        <p className="font-semibold text-foreground mb-1">No users yet</p>
        <p className="text-sm text-muted-foreground">
          Users will appear here once they sign in.
        </p>
      </div>
    );
  }

  return (
    <div
      className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm"
      data-ocid="users-table"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                User
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground hidden sm:table-cell">
                Current Role
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground hidden md:table-cell">
                Joined
              </th>
              <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Change Role
              </th>
              <th className="py-3 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserRow key={user.id.toText()} user={user} />
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-3 border-t border-border bg-muted/20">
        <p className="text-xs text-muted-foreground">
          {users.length} {users.length === 1 ? "user" : "users"} registered
        </p>
      </div>
    </div>
  );
}
