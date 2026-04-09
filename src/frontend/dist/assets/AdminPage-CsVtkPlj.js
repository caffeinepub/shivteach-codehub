import { c as createLucideIcon, u as useActor, b as useQuery, j as jsxRuntimeExports, S as Skeleton, U as User, l as useQueryClient, r as reactExports, g as ue, B as Button, d as createActor, m as UserRole, n as BookOpen } from "./index-BiCQkVgh.js";
import { P as ProtectedRoute } from "./ProtectedRoute-BOobbQNn.js";
import { B as Badge } from "./badge-DCvABQEj.js";
import { S as Select, a as SelectTrigger, b as SelectValue, d as SelectContent, e as SelectItem } from "./select-B2xiduUB.js";
import { u as useMutation } from "./useMutation-eTmFPz7D.js";
import { C as CircleCheck } from "./circle-check-CIRp84dp.js";
import { S as Send } from "./index-D1a0yfMW.js";
import { F as FileText } from "./file-text-NksTZHqJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const ROLE_OPTIONS = ["admin", "author", "user"];
function roleBadgeClass(role) {
  switch (role) {
    case "admin":
      return "bg-primary/10 text-primary border-primary/20";
    case "author":
      return "bg-accent/10 text-accent-foreground border-accent/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}
function RoleIcon({ role }) {
  if (role === "admin")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 12, className: "mr-1 text-primary" });
  if (role === "author")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 12, className: "mr-1 text-accent-foreground" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 12, className: "mr-1 text-muted-foreground" });
}
function formatDate(ts) {
  const ms = Number(ts / 1000000n);
  if (ms === 0) return "—";
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function UserRow({ user }) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [selectedRole, setSelectedRole] = reactExports.useState(
    user.role ?? "user"
  );
  const isDirty = selectedRole !== user.role;
  const mutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      await actor.changeUserRole(user.id, selectedRole);
    },
    onSuccess: () => {
      ue.success(
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15, className: "text-primary" }),
          "Role updated to ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: selectedRole }),
          " for",
          " ",
          user.name || "user"
        ] })
      );
      queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
    onError: () => {
      ue.error(
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 15, className: "text-destructive" }),
          "Failed to update role. Please try again."
        ] })
      );
    }
  });
  const shortId = `${user.id.toText().slice(0, 10)}…`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border last:border-0 hover:bg-muted/40 transition-colors",
      "data-ocid": "user-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-primary", children: (user.name || "?").charAt(0).toUpperCase() }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate text-sm", children: user.name || "Unnamed User" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono truncate", children: shortId })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: `text-xs flex items-center w-fit rounded-full px-2 py-0.5 ${roleBadgeClass(user.role)}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RoleIcon, { role: user.role }),
              user.role
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: formatDate(user.joinedAt) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: selectedRole,
            onValueChange: (v) => setSelectedRole(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-[110px] h-8 text-xs rounded-lg border-input",
                  "data-ocid": "role-select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ROLE_OPTIONS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r, className: "text-xs", children: r.charAt(0).toUpperCase() + r.slice(1) }, r)) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            variant: isDirty ? "default" : "ghost",
            disabled: !isDirty || mutation.isPending,
            onClick: () => mutation.mutate(),
            className: "h-8 text-xs rounded-lg transition-all",
            "data-ocid": "save-role-btn",
            children: mutation.isPending ? "Saving…" : "Save"
          }
        ) })
      ]
    }
  );
}
function UserRoleTable() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { data: users, isLoading } = useQuery({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllUsers();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 3e4
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl border border-border overflow-hidden shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-full shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 flex-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20 hidden sm:block" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-14" })
    ] }, i)) }) });
  }
  if (!users || users.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl border border-border p-12 text-center shadow-sm",
        "data-ocid": "users-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 24, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "No users yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Users will appear here once they sign in." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-2xl border border-border overflow-hidden shadow-sm",
      "data-ocid": "users-table",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "User" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground hidden sm:table-cell", children: "Current Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground hidden md:table-cell", children: "Joined" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Change Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Action" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: users.map((user) => /* @__PURE__ */ jsxRuntimeExports.jsx(UserRow, { user }, user.id.toText())) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-t border-border bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          users.length,
          " ",
          users.length === 1 ? "user" : "users",
          " registered"
        ] }) })
      ]
    }
  );
}
function StatCard({
  label,
  value,
  icon: Icon,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 shadow-sm border border-border flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-12 h-12 rounded-xl flex items-center justify-center ${color}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: "text-primary" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: Number(value).toLocaleString() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: label })
    ] })
  ] });
}
function AdminDashboard() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getAdminStats();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 3e4
  });
  const statCards = [
    {
      label: "Total Users",
      value: (stats == null ? void 0 : stats.totalUsers) ?? 0n,
      icon: Users,
      color: "bg-primary/10"
    },
    {
      label: "Total Problems",
      value: (stats == null ? void 0 : stats.totalProblems) ?? 0n,
      icon: ChartColumn,
      color: "bg-accent/10"
    },
    {
      label: "Total Blogs",
      value: (stats == null ? void 0 : stats.totalBlogs) ?? 0n,
      icon: BookOpen,
      color: "bg-secondary"
    },
    {
      label: "Submissions",
      value: (stats == null ? void 0 : stats.totalSubmissions) ?? 0n,
      icon: Send,
      color: "bg-muted"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-5xl mx-auto px-4 py-8 space-y-8",
      "data-ocid": "admin-dashboard",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 20, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Admin Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Platform overview and user management" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "admin-stats", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13 }),
            "Platform Stats"
          ] }),
          statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-2xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: statCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...card }, card.label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "admin-users", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 13 }),
            "User Management"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserRoleTable, {})
        ] })
      ]
    }
  );
}
function AdminPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.admin, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDashboard, {}) });
}
export {
  AdminPage as default
};
