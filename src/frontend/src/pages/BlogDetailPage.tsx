import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Heart,
  User,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { createActor } from "../backend";
import { MarkdownRenderer } from "../components/MarkdownRenderer";
import { useAuth } from "../hooks/useAuth";
import type { BlogPost } from "../types";

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function BlogDetailSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 space-y-6">
      <Skeleton className="h-5 w-24" />
      <Skeleton className="w-full h-64 rounded-2xl" />
      <div className="space-y-3">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-48" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
      <div className="space-y-3">
        {["sk-l1", "sk-l2", "sk-l3", "sk-l4", "sk-l5", "sk-l6"].map((k, i) => (
          <Skeleton
            key={k}
            className={`h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function BlogDetailPage() {
  const { id } = useParams({ from: "/blogs/$id" });
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const { identity, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const blogId = useMemo(() => BigInt(id), [id]);

  const {
    data: blog,
    isLoading,
    error,
  } = useQuery<BlogPost | null>({
    queryKey: ["blog", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlog(blogId);
    },
    enabled: !!actor && !actorFetching,
  });

  const myPrincipal = identity?.getPrincipal();

  const isLiked = useMemo(() => {
    if (!blog || !myPrincipal) return false;
    return blog.likedBy.some((p) => p.toText() === myPrincipal.toText());
  }, [blog, myPrincipal]);

  const isBookmarked = useMemo(() => {
    if (!blog || !myPrincipal) return false;
    return blog.bookmarkedBy.some((p) => p.toText() === myPrincipal.toText());
  }, [blog, myPrincipal]);

  // Optimistic like count
  const [optimisticLiked, setOptimisticLiked] = useState<boolean | null>(null);
  const [optimisticLikeCount, setOptimisticLikeCount] = useState<number | null>(
    null,
  );
  const [optimisticBookmarked, setOptimisticBookmarked] = useState<
    boolean | null
  >(null);

  const displayLiked = optimisticLiked ?? isLiked;
  const displayBookmarked = optimisticBookmarked ?? isBookmarked;
  const displayLikeCount =
    optimisticLikeCount ?? (blog ? blog.likedBy.length : 0);

  const likeMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.likeBlog(blogId);
    },
    onMutate: () => {
      const currentLiked = optimisticLiked ?? isLiked;
      const currentCount =
        optimisticLikeCount ?? (blog ? blog.likedBy.length : 0);
      setOptimisticLiked(!currentLiked);
      setOptimisticLikeCount(
        currentLiked ? currentCount - 1 : currentCount + 1,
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
    },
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
    },
  });

  const handleLike = useCallback(() => {
    if (!isAuthenticated) return;
    likeMutation.mutate();
  }, [isAuthenticated, likeMutation]);

  const handleBookmark = useCallback(() => {
    if (!isAuthenticated) return;
    bookmarkMutation.mutate();
  }, [isAuthenticated, bookmarkMutation]);

  if (isLoading) return <BlogDetailSkeleton />;

  if (error || !blog) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 md:px-8 py-20 text-center"
        data-ocid="blog-not-found"
      >
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📄</span>
        </div>
        <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
          Article Not Found
        </h2>
        <p className="text-muted-foreground mb-6 text-sm">
          This article may have been removed or the link is incorrect.
        </p>
        <Link to="/blogs">
          <Button type="button" variant="default" className="rounded-xl">
            Browse All Articles
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Hero image */}
      {blog.coverImageUrl && (
        <div className="w-full max-h-80 overflow-hidden relative">
          <img
            src={blog.coverImageUrl}
            alt={blog.title}
            className="w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 md:px-8 py-6 w-full">
        {/* Back link */}
        <Link
          to="/blogs"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 group"
          data-ocid="blog-back-link"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          All Articles
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="rounded-full text-xs px-3 py-1 font-medium"
            >
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Title */}
        <h1
          className="font-display text-2xl md:text-4xl font-bold text-foreground leading-tight mb-4"
          data-ocid="blog-title"
        >
          {blog.title}
        </h1>

        {/* Author & date row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="font-medium text-foreground">
              {blog.authorName}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(blog.createdAt)}</span>
          </div>
          {blog.updatedAt !== blog.createdAt && (
            <span className="text-xs">
              Updated {formatDate(blog.updatedAt)}
            </span>
          )}
        </div>

        {/* Action bar */}
        <div
          className="flex items-center gap-3 mb-8"
          data-ocid="blog-action-bar"
        >
          <button
            type="button"
            onClick={handleLike}
            disabled={!isAuthenticated || likeMutation.isPending}
            data-ocid="blog-like-btn"
            aria-label={displayLiked ? "Unlike article" : "Like article"}
            className={[
              "flex items-center gap-2 px-4 py-2 rounded-xl border transition-smooth font-medium text-sm",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              displayLiked
                ? "bg-primary/10 border-primary/40 text-primary hover:bg-primary/15"
                : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80",
              !isAuthenticated ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            <Heart
              className={`w-4 h-4 transition-smooth ${displayLiked ? "fill-primary text-primary scale-110" : ""}`}
            />
            <span>{displayLikeCount}</span>
            <span className="hidden sm:inline">
              {displayLiked ? "Liked" : "Like"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleBookmark}
            disabled={!isAuthenticated || bookmarkMutation.isPending}
            data-ocid="blog-bookmark-btn"
            aria-label={
              displayBookmarked ? "Remove bookmark" : "Bookmark article"
            }
            className={[
              "flex items-center gap-2 px-4 py-2 rounded-xl border transition-smooth font-medium text-sm",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              displayBookmarked
                ? "bg-primary/10 border-primary/40 text-primary hover:bg-primary/15"
                : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80",
              !isAuthenticated ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            {displayBookmarked ? (
              <BookmarkCheck className="w-4 h-4 fill-primary text-primary" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">
              {displayBookmarked ? "Saved" : "Save"}
            </span>
          </button>

          {!isAuthenticated && (
            <p className="text-xs text-muted-foreground">
              Sign in to like or bookmark
            </p>
          )}
        </div>

        {/* Markdown content */}
        <article data-ocid="blog-content">
          <MarkdownRenderer content={blog.content} />
        </article>

        {/* Footer author card */}
        <div className="mt-12 p-6 rounded-2xl bg-muted/40 border border-border flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-foreground font-display">
              {blog.authorName}
            </p>
            <p className="text-xs text-muted-foreground">
              Author · ShivTeach CodeHub
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 pt-8 border-t border-border">
          <Link to="/blogs">
            <Button
              type="button"
              variant="outline"
              className="rounded-xl gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Articles
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
