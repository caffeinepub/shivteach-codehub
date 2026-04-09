import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, i as useParams, u as useActor, k as useAuth, l as useQueryClient, b as useQuery, L as Link, B as Button, U as User, S as Skeleton, d as createActor } from "./index-BiCQkVgh.js";
import { B as Badge } from "./badge-DCvABQEj.js";
import { u as useMutation } from "./useMutation-eTmFPz7D.js";
import { A as ArrowLeft } from "./arrow-left-BPaidQrV.js";
import { H as Heart } from "./heart-WPePyL_H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
];
const BookmarkCheck = createLucideIcon("bookmark-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
];
const Bookmark = createLucideIcon("bookmark", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
function parseMarkdown(md) {
  let html = md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => {
    const langAttr = lang ? ` data-lang="${lang}"` : "";
    return `<pre${langAttr}><code>${code.trimEnd()}</code></pre>`;
  }).replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/^#{6}\s+(.+)$/gm, "<h6>$1</h6>").replace(/^#{5}\s+(.+)$/gm, "<h5>$1</h5>").replace(/^#{4}\s+(.+)$/gm, "<h4>$1</h4>").replace(/^#{3}\s+(.+)$/gm, "<h3>$1</h3>").replace(/^#{2}\s+(.+)$/gm, "<h2>$1</h2>").replace(/^#{1}\s+(.+)$/gm, "<h1>$1</h1>").replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/__(.+?)__/g, "<strong>$1</strong>").replace(/_(.+?)_/g, "<em>$1</em>").replace(/~~(.+?)~~/g, "<del>$1</del>").replace(/^[-*_]{3,}$/gm, "<hr/>").replace(/^&gt;\s*(.+)$/gm, "<blockquote>$1</blockquote>").replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<img src="$2" alt="$1" loading="lazy"/>'
  ).replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  ).replace(/^[-*+]\s+(.+)$/gm, "<li>$1</li>").replace(/^\d+\.\s+(.+)$/gm, "<oli>$1</oli>");
  html = html.replace(/(<li>.*?<\/li>\n?)+/gs, (m) => `<ul>${m}</ul>`);
  html = html.replace(/<oli>/g, "<li>").replace(/<\/oli>/g, "</li>");
  html = html.replace(/(<li>.*?<\/li>\n?)+/gs, (m) => {
    if (m.includes("<ul>")) return m;
    return `<ol>${m}</ol>`;
  });
  const lines = html.split("\n");
  const result = [];
  let inBlock = false;
  for (const line of lines) {
    const trimmed = line.trim();
    const isBlock = /^<(h[1-6]|ul|ol|li|pre|blockquote|hr|img|p)/.test(trimmed);
    if (!trimmed) {
      if (!inBlock) result.push("");
      inBlock = false;
      continue;
    }
    if (isBlock) {
      result.push(line);
      inBlock = true;
    } else {
      result.push(`<p>${line}</p>`);
      inBlock = false;
    }
  }
  return result.join("\n");
}
function MarkdownRenderer({
  content,
  className = ""
}) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = parseMarkdown(content);
    }
  }, [content]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: [
        "prose-shivteach",
        "[&_h1]:text-3xl [&_h1]:font-display [&_h1]:font-bold [&_h1]:text-foreground [&_h1]:mb-4 [&_h1]:mt-8",
        "[&_h2]:text-2xl [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-3 [&_h2]:mt-6",
        "[&_h3]:text-xl [&_h3]:font-display [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mb-2 [&_h3]:mt-5",
        "[&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-foreground [&_h4]:mb-2 [&_h4]:mt-4",
        "[&_p]:text-foreground/85 [&_p]:leading-relaxed [&_p]:mb-4",
        "[&_a]:text-primary [&_a]:underline-offset-4 [&_a]:decoration-primary/40 [&_a:hover]:decoration-primary [&_a]:transition-colors",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_em]:italic [&_em]:text-foreground/80",
        "[&_del]:line-through [&_del]:text-muted-foreground",
        "[&_code]:bg-muted [&_code]:text-primary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:text-sm [&_code]:font-mono",
        "[&_pre]:bg-muted [&_pre]:rounded-xl [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:mb-4 [&_pre]:border [&_pre]:border-border",
        "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-foreground/90 [&_pre_code]:text-sm",
        "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-1",
        "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-1",
        "[&_li]:text-foreground/85 [&_li]:leading-relaxed",
        "[&_blockquote]:border-l-4 [&_blockquote]:border-primary/40 [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-4 [&_blockquote]:text-muted-foreground [&_blockquote]:italic [&_blockquote]:bg-muted/40 [&_blockquote]:rounded-r-lg",
        "[&_hr]:border-border [&_hr]:my-8",
        "[&_img]:rounded-xl [&_img]:w-full [&_img]:object-cover [&_img]:my-4 [&_img]:shadow-card",
        className
      ].join(" ")
    }
  );
}
function formatDate(ts) {
  return new Date(Number(ts / 1000000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function BlogDetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 md:px-8 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full h-64 rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["sk-l1", "sk-l2", "sk-l3", "sk-l4", "sk-l5", "sk-l6"].map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: `h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"}`
      },
      k
    )) })
  ] });
}
function BlogDetailPage() {
  const { id } = useParams({ from: "/blogs/$id" });
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { identity, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();
  const blogId = reactExports.useMemo(() => BigInt(id), [id]);
  const {
    data: blog,
    isLoading,
    error
  } = useQuery({
    queryKey: ["blog", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlog(blogId);
    },
    enabled: !!actor && !actorFetching
  });
  const myPrincipal = identity == null ? void 0 : identity.getPrincipal();
  const isLiked = reactExports.useMemo(() => {
    if (!blog || !myPrincipal) return false;
    return blog.likedBy.some((p) => p.toText() === myPrincipal.toText());
  }, [blog, myPrincipal]);
  const isBookmarked = reactExports.useMemo(() => {
    if (!blog || !myPrincipal) return false;
    return blog.bookmarkedBy.some((p) => p.toText() === myPrincipal.toText());
  }, [blog, myPrincipal]);
  const [optimisticLiked, setOptimisticLiked] = reactExports.useState(null);
  const [optimisticLikeCount, setOptimisticLikeCount] = reactExports.useState(
    null
  );
  const [optimisticBookmarked, setOptimisticBookmarked] = reactExports.useState(null);
  const displayLiked = optimisticLiked ?? isLiked;
  const displayBookmarked = optimisticBookmarked ?? isBookmarked;
  const displayLikeCount = optimisticLikeCount ?? (blog ? blog.likedBy.length : 0);
  const likeMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.likeBlog(blogId);
    },
    onMutate: () => {
      const currentLiked = optimisticLiked ?? isLiked;
      const currentCount = optimisticLikeCount ?? (blog ? blog.likedBy.length : 0);
      setOptimisticLiked(!currentLiked);
      setOptimisticLikeCount(
        currentLiked ? currentCount - 1 : currentCount + 1
      );
    },
    onSuccess: () => {
      setOptimisticLiked(null);
      setOptimisticLikeCount(null);
      queryClient.invalidateQueries({ queryKey: ["blog", id] });
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: () => {
      setOptimisticLiked(null);
      setOptimisticLikeCount(null);
    }
  });
  const bookmarkMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.bookmarkBlog(blogId);
    },
    onMutate: () => {
      setOptimisticBookmarked(!(optimisticBookmarked ?? isBookmarked));
    },
    onSuccess: () => {
      setOptimisticBookmarked(null);
      queryClient.invalidateQueries({ queryKey: ["blog", id] });
    },
    onError: () => {
      setOptimisticBookmarked(null);
    }
  });
  const handleLike = reactExports.useCallback(() => {
    if (!isAuthenticated) return;
    likeMutation.mutate();
  }, [isAuthenticated, likeMutation]);
  const handleBookmark = reactExports.useCallback(() => {
    if (!isAuthenticated) return;
    bookmarkMutation.mutate();
  }, [isAuthenticated, bookmarkMutation]);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(BlogDetailSkeleton, {});
  if (error || !blog) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-3xl mx-auto px-4 md:px-8 py-20 text-center",
        "data-ocid": "blog-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "📄" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground mb-2", children: "Article Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 text-sm", children: "This article may have been removed or the link is incorrect." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blogs", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "default", className: "rounded-xl", children: "Browse All Articles" }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    blog.coverImageUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-h-80 overflow-hidden relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: blog.coverImageUrl,
          alt: blog.title,
          className: "w-full h-80 object-cover"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 md:px-8 py-6 w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/blogs",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 group",
          "data-ocid": "blog-back-link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 group-hover:-translate-x-0.5 transition-transform" }),
            "All Articles"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: blog.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "secondary",
          className: "rounded-full text-xs px-3 py-1 font-medium",
          children: [
            "#",
            tag
          ]
        },
        tag
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "font-display text-2xl md:text-4xl font-bold text-foreground leading-tight mb-4",
          "data-ocid": "blog-title",
          children: blog.title
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: blog.authorName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(blog.createdAt) })
        ] }),
        blog.updatedAt !== blog.createdAt && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs", children: [
          "Updated ",
          formatDate(blog.updatedAt)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 mb-8",
          "data-ocid": "blog-action-bar",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleLike,
                disabled: !isAuthenticated || likeMutation.isPending,
                "data-ocid": "blog-like-btn",
                "aria-label": displayLiked ? "Unlike article" : "Like article",
                className: [
                  "flex items-center gap-2 px-4 py-2 rounded-xl border transition-smooth font-medium text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  displayLiked ? "bg-primary/10 border-primary/40 text-primary hover:bg-primary/15" : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80",
                  !isAuthenticated ? "cursor-not-allowed opacity-60" : ""
                ].join(" "),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Heart,
                    {
                      className: `w-4 h-4 transition-smooth ${displayLiked ? "fill-primary text-primary scale-110" : ""}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: displayLikeCount }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: displayLiked ? "Liked" : "Like" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleBookmark,
                disabled: !isAuthenticated || bookmarkMutation.isPending,
                "data-ocid": "blog-bookmark-btn",
                "aria-label": displayBookmarked ? "Remove bookmark" : "Bookmark article",
                className: [
                  "flex items-center gap-2 px-4 py-2 rounded-xl border transition-smooth font-medium text-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  displayBookmarked ? "bg-primary/10 border-primary/40 text-primary hover:bg-primary/15" : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80",
                  !isAuthenticated ? "cursor-not-allowed opacity-60" : ""
                ].join(" "),
                children: [
                  displayBookmarked ? /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { className: "w-4 h-4 fill-primary text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-4 h-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: displayBookmarked ? "Saved" : "Save" })
                ]
              }
            ),
            !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Sign in to like or bookmark" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("article", { "data-ocid": "blog-content", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownRenderer, { content: blog.content }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 p-6 rounded-2xl bg-muted/40 border border-border flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-6 h-6 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground font-display", children: blog.authorName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Author · ShivTeach CodeHub" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 pt-8 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blogs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          className: "rounded-xl gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "Back to All Articles"
          ]
        }
      ) }) })
    ] })
  ] });
}
export {
  BlogDetailPage as default
};
