import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, a as cn, u as useActor, r as reactExports, b as useQuery, D as Difficulty, C as CodeXml, B as Button, S as Skeleton, d as createActor } from "./index-BiCQkVgh.js";
import { B as Badge } from "./badge-DCvABQEj.js";
import { I as Input } from "./input-kfzvwACE.js";
import { C as Card } from "./card-Dk0Vt3Yl.js";
import { D as DifficultyBadge } from "./DifficultyBadge-Dh1CFf4-.js";
import { S as Search } from "./search-6DE8206w.js";
import { X } from "./x-Dtahyr16.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode);
function ProblemCard({ problem, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/problems/$id",
      params: { id: String(problem.id) },
      "data-ocid": "problem-card",
      className: "block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: cn(
            "group flex items-center gap-4 px-4 py-3.5 rounded-2xl border border-border",
            "shadow-card hover:shadow-elevated transition-smooth cursor-pointer",
            "hover:border-primary/40 bg-card",
            "animate-slide-up"
          ),
          style: { animationDelay: `${index * 40}ms` },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-muted-foreground w-8 shrink-0 text-right", children: index + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors duration-200", children: problem.title }),
              problem.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mt-1.5", children: [
                problem.tags.slice(0, 4).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-xs px-2 py-0 rounded-full font-normal",
                    children: tag
                  },
                  tag
                )),
                problem.tags.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground self-center", children: [
                  "+",
                  problem.tags.length - 4
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DifficultyBadge, { difficulty: problem.difficulty }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChevronRight,
                {
                  size: 16,
                  className: "text-muted-foreground group-hover:text-primary transition-colors duration-200 -translate-x-1 group-hover:translate-x-0 transition-transform"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const DIFFICULTY_FILTERS = [
  { label: "All", value: null },
  { label: "Easy", value: Difficulty.easy },
  { label: "Medium", value: Difficulty.medium },
  { label: "Hard", value: Difficulty.hard }
];
const ALL_TAGS = [
  "Array",
  "String",
  "Hash Table",
  "Dynamic Programming",
  "Two Pointers",
  "Sorting",
  "Binary Search",
  "Tree",
  "Graph",
  "Recursion",
  "Stack",
  "Queue"
];
const SKELETON_IDS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];
function ProblemsPage() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const [difficulty, setDifficulty] = reactExports.useState(null);
  const [activeTag, setActiveTag] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const { data: problems = [], isLoading } = useQuery({
    queryKey: ["problems", difficulty, activeTag],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProblems(difficulty, activeTag);
    },
    enabled: !!actor && !actorFetching,
    staleTime: 3e4
  });
  const filtered = search.trim() ? problems.filter(
    (p) => p.title.toLowerCase().includes(search.toLowerCase())
  ) : problems;
  const counts = {
    easy: problems.filter((p) => p.difficulty === Difficulty.easy).length,
    medium: problems.filter((p) => p.difficulty === Difficulty.medium).length,
    hard: problems.filter((p) => p.difficulty === Difficulty.hard).length
  };
  function clearFilters() {
    setDifficulty(null);
    setActiveTag(null);
    setSearch("");
  }
  const hasFilters = difficulty !== null || activeTag !== null || search.trim() !== "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-full bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 py-5 md:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { size: 16, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Problems" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground ml-11", children: isLoading ? "Loading…" : `${problems.length} problems · ${counts.easy} easy · ${counts.medium} medium · ${counts.hard} hard` })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-5 md:px-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 15,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search problems…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 rounded-xl bg-card",
            "data-ocid": "problem-search"
          }
        ),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearch(""),
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
            "aria-label": "Clear search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { size: 14, className: "text-muted-foreground" }),
        DIFFICULTY_FILTERS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: difficulty === value ? "default" : "outline",
            size: "sm",
            onClick: () => setDifficulty(value),
            className: "rounded-full h-7 px-3 text-xs",
            "data-ocid": `difficulty-filter-${label.toLowerCase()}`,
            children: label
          },
          label
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: ALL_TAGS.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: activeTag === tag ? "default" : "secondary",
          className: "cursor-pointer rounded-full text-xs transition-smooth hover:opacity-80 select-none",
          onClick: () => setActiveTag(activeTag === tag ? null : tag),
          "data-ocid": `tag-filter-${tag.toLowerCase().replace(/\s+/g, "-")}`,
          children: tag
        },
        tag
      )) }),
      hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 animate-fade-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          filtered.length,
          " result",
          filtered.length !== 1 ? "s" : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: clearFilters,
            className: "h-6 px-2 text-xs rounded-full text-muted-foreground hover:text-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11, className: "mr-1" }),
              "Clear filters"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: SKELETON_IDS.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-2xl" }, id)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "problems-empty",
          className: "flex flex-col items-center justify-center py-16 text-center animate-fade-in",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl mb-4", children: "🔍" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No problems found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-4", children: "Try adjusting your search or filters" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: clearFilters,
                className: "rounded-full",
                children: "Clear all filters"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: filtered.map((problem, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProblemCard,
        {
          problem,
          index: i
        },
        String(problem.id)
      )) })
    ] })
  ] });
}
export {
  ProblemsPage as default
};
