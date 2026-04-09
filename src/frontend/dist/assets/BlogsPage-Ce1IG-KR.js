import { j as jsxRuntimeExports, L as Link, u as useActor, r as reactExports, b as useQuery, S as Skeleton, d as createActor } from "./index-BiCQkVgh.js";
import { B as Badge } from "./badge-DCvABQEj.js";
import { I as Input } from "./input-kfzvwACE.js";
import { C as Card } from "./card-Dk0Vt3Yl.js";
import { H as Heart } from "./heart-WPePyL_H.js";
import { S as Search } from "./search-6DE8206w.js";
import { X } from "./x-Dtahyr16.js";
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
const FALLBACK_COVERS = [
  "/assets/generated/blog-cover-default.jpg",
  "/assets/images/placeholder.svg"
];
function BlogCoverImage({ src, alt }) {
  const handleError = (e) => {
    const img = e.currentTarget;
    const idx = FALLBACK_COVERS.indexOf(
      img.src.split(window.location.origin)[1]
    );
    const next = FALLBACK_COVERS[idx + 1];
    if (next) img.src = next;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: src || FALLBACK_COVERS[0],
      alt,
      onError: handleError,
      className: "w-full h-44 object-cover transition-smooth group-hover:scale-105"
    }
  );
}
function BlogCard({ blog }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/blogs/$id",
      params: { id: blog.id.toString() },
      "data-ocid": "blog-card-link",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "group overflow-hidden rounded-2xl shadow-card border-border/60 hover:shadow-elevated transition-smooth cursor-pointer h-full flex flex-col bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-t-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BlogCoverImage, { src: blog.coverImageUrl, alt: blog.title }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-4 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 min-h-[24px]", children: blog.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "secondary",
              className: "text-xs px-2 py-0.5 rounded-full font-medium",
              children: [
                "#",
                tag
              ]
            },
            tag
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200", children: blog.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                "by",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground/80", children: blog.authorName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(blog.createdAt) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: blog.likeCount.toString() })
            ] })
          ] })
        ] })
      ] })
    }
  );
}
const POPULAR_TAGS = [
  "javascript",
  "python",
  "algorithms",
  "webdev",
  "career",
  "system-design"
];
const PAGE_SIZE = 9;
function BlogCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl overflow-hidden border border-border/60 shadow-card bg-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full h-44 rounded-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-10" })
      ] })
    ] })
  ] });
}
const skeletonKeys = Array.from({ length: 6 }, (_, i) => `sk-blog-${i}`);
function BlogsPage() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const [search, setSearch] = reactExports.useState("");
  const [selectedTag, setSelectedTag] = reactExports.useState(null);
  const [page, setPage] = reactExports.useState(1);
  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogs();
    },
    enabled: !!actor && !actorFetching
  });
  const filtered = reactExports.useMemo(() => {
    let list = blogs;
    if (selectedTag) {
      list = list.filter((b) => b.tags.includes(selectedTag));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (b) => b.title.toLowerCase().includes(q) || b.authorName.toLowerCase().includes(q) || b.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [blogs, search, selectedTag]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  const allTags = reactExports.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const b of blogs) {
      for (const t of b.tags) set.add(t);
    }
    for (const t of POPULAR_TAGS) set.add(t);
    return Array.from(set).slice(0, 10);
  }, [blogs]);
  function handleTagToggle(tag) {
    setSelectedTag((prev) => prev === tag ? null : tag);
    setPage(1);
  }
  function handleSearch(e) {
    setSearch(e.target.value);
    setPage(1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 md:px-8 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl font-bold text-foreground", children: "Blog Articles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1 text-sm md:text-base", children: "Tutorials, guides, and deep-dives from the ShivTeach community" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/30 border-b border-border px-4 md:px-8 py-4 sticky top-0 z-10 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "blog-search-input",
            value: search,
            onChange: handleSearch,
            placeholder: "Search articles, authors, tags...",
            className: "pl-9 rounded-xl bg-background"
          }
        ),
        search && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setSearch("");
              setPage(1);
            },
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Clear search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", "data-ocid": "blog-tag-filters", children: [
        allTags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => handleTagToggle(tag),
            className: "transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full",
            "data-ocid": `blog-tag-${tag}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: selectedTag === tag ? "default" : "secondary",
                className: "cursor-pointer px-3 py-1 rounded-full text-xs font-medium hover:opacity-80",
                children: [
                  "#",
                  tag
                ]
              }
            )
          },
          tag
        )),
        selectedTag && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setSelectedTag(null);
              setPage(1);
            },
            className: "text-xs text-primary hover:text-primary/80 transition-colors underline underline-offset-2",
            children: "Clear filter"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 md:px-8 py-6 max-w-6xl mx-auto w-full", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: skeletonKeys.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(BlogCardSkeleton, {}, k)) }) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "blogs-empty-state",
        className: "flex flex-col items-center justify-center py-20 gap-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "No articles found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: search || selectedTag ? "Try adjusting your search or clearing the tag filter." : "No blog posts are published yet. Check back soon!" }),
          (search || selectedTag) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setSearch("");
                setSelectedTag(null);
                setPage(1);
              },
              className: "text-sm text-primary hover:text-primary/80 underline underline-offset-2 transition-colors",
              children: "Clear all filters"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
        filtered.length,
        " article",
        filtered.length !== 1 ? "s" : "",
        selectedTag && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          " ",
          "tagged",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
            "#",
            selectedTag
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in",
          "data-ocid": "blogs-grid",
          children: paginated.map((blog) => /* @__PURE__ */ jsxRuntimeExports.jsx(BlogCard, { blog }, blog.id.toString()))
        }
      ),
      totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-center gap-2 mt-10",
          "data-ocid": "blogs-pagination",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setPage((p) => Math.max(1, p - 1)),
                disabled: currentPage === 1,
                className: "px-4 py-2 text-sm font-medium rounded-xl border border-border bg-card text-foreground disabled:opacity-40 hover:bg-muted transition-smooth",
                children: "Previous"
              }
            ),
            Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setPage(p),
                  className: [
                    "w-9 h-9 text-sm font-medium rounded-xl border transition-smooth",
                    p === currentPage ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:bg-muted"
                  ].join(" "),
                  children: p
                },
                p
              )
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                disabled: currentPage === totalPages,
                className: "px-4 py-2 text-sm font-medium rounded-xl border border-border bg-card text-foreground disabled:opacity-40 hover:bg-muted transition-smooth",
                children: "Next"
              }
            )
          ]
        }
      )
    ] }) })
  ] });
}
export {
  BlogsPage as default
};
