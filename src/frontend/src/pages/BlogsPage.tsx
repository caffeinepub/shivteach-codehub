import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { createActor } from "../backend";
import { BlogCard } from "../components/BlogCard";
import type { BlogSummary } from "../types";

const POPULAR_TAGS = [
  "javascript",
  "python",
  "algorithms",
  "webdev",
  "career",
  "system-design",
];
const PAGE_SIZE = 9;

function BlogCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border/60 shadow-card bg-card">
      <Skeleton className="w-full h-44 rounded-none" />
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <div className="flex justify-between pt-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-10" />
        </div>
      </div>
    </div>
  );
}

const skeletonKeys = Array.from({ length: 6 }, (_, i) => `sk-blog-${i}`);

export default function BlogsPage() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const { data: blogs = [], isLoading } = useQuery<BlogSummary[]>({
    queryKey: ["blogs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogs();
    },
    enabled: !!actor && !actorFetching,
  });

  const filtered = useMemo(() => {
    let list = blogs;
    if (selectedTag) {
      list = list.filter((b) => b.tags.includes(selectedTag));
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.authorName.toLowerCase().includes(q) ||
          b.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [blogs, search, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const b of blogs) {
      for (const t of b.tags) set.add(t);
    }
    for (const t of POPULAR_TAGS) set.add(t);
    return Array.from(set).slice(0, 10);
  }, [blogs]);

  function handleTagToggle(tag: string) {
    setSelectedTag((prev) => (prev === tag ? null : tag));
    setPage(1);
  }

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
    setPage(1);
  }

  return (
    <>
      {/* Page header */}
      <div className="bg-card border-b border-border px-4 md:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Blog Articles
          </h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Tutorials, guides, and deep-dives from the ShivTeach community
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-muted/30 border-b border-border px-4 md:px-8 py-4 sticky top-0 z-10 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex flex-col gap-3">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              data-ocid="blog-search-input"
              value={search}
              onChange={handleSearch}
              placeholder="Search articles, authors, tags..."
              className="pl-9 rounded-xl bg-background"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2" data-ocid="blog-tag-filters">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagToggle(tag)}
                className="transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                data-ocid={`blog-tag-${tag}`}
              >
                <Badge
                  variant={selectedTag === tag ? "default" : "secondary"}
                  className="cursor-pointer px-3 py-1 rounded-full text-xs font-medium hover:opacity-80"
                >
                  #{tag}
                </Badge>
              </button>
            ))}
            {selectedTag && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTag(null);
                  setPage(1);
                }}
                className="text-xs text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
              >
                Clear filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="px-4 md:px-8 py-6 max-w-6xl mx-auto w-full">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skeletonKeys.map((k) => (
              <BlogCardSkeleton key={k} />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div
            data-ocid="blogs-empty-state"
            className="flex flex-col items-center justify-center py-20 gap-4 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
              <Search className="w-7 h-7 text-muted-foreground" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              No articles found
            </h2>
            <p className="text-muted-foreground text-sm max-w-xs">
              {search || selectedTag
                ? "Try adjusting your search or clearing the tag filter."
                : "No blog posts are published yet. Check back soon!"}
            </p>
            {(search || selectedTag) && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedTag(null);
                  setPage(1);
                }}
                className="text-sm text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted-foreground">
                {filtered.length} article{filtered.length !== 1 ? "s" : ""}
                {selectedTag && (
                  <>
                    {" "}
                    tagged{" "}
                    <span className="font-medium text-foreground">
                      #{selectedTag}
                    </span>
                  </>
                )}
              </p>
            </div>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in"
              data-ocid="blogs-grid"
            >
              {paginated.map((blog) => (
                <BlogCard key={blog.id.toString()} blog={blog} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div
                className="flex items-center justify-center gap-2 mt-10"
                data-ocid="blogs-pagination"
              >
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium rounded-xl border border-border bg-card text-foreground disabled:opacity-40 hover:bg-muted transition-smooth"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPage(p)}
                      className={[
                        "w-9 h-9 text-sm font-medium rounded-xl border transition-smooth",
                        p === currentPage
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card text-foreground border-border hover:bg-muted",
                      ].join(" ")}
                    >
                      {p}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-medium rounded-xl border border-border bg-card text-foreground disabled:opacity-40 hover:bg-muted transition-smooth"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
