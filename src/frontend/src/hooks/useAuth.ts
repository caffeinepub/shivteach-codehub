import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import { UserRole } from "../types";

export function useAuth() {
  const { identity, loginStatus, login, clear } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const isAuthenticated = loginStatus === "success" && !!identity;

  const { data: role, isLoading: roleLoading } = useQuery<UserRole>({
    queryKey: ["callerRole", identity?.getPrincipal().toText()],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      try {
        return await actor.getCallerUserRole();
      } catch {
        return UserRole.guest;
      }
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 30_000,
  });

  const resolvedRole = isAuthenticated
    ? (role ?? UserRole.user)
    : UserRole.guest;

  return {
    identity,
    isAuthenticated,
    loginStatus,
    login,
    logout: clear,
    role: resolvedRole,
    isAdmin: resolvedRole === UserRole.admin,
    isAuthor:
      resolvedRole === UserRole.admin ||
      resolvedRole === ("author" as UserRole),
    roleLoading: isAuthenticated && roleLoading,
  };
}
