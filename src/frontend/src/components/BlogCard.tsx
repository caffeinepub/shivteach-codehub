import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { BlogSummary } from "../types";

interface BlogCardProps {
  blog: BlogSummary;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const FALLBACK_COVERS = [
  "/assets/generated/blog-cover-default.jpg",
  "/assets/images/placeholder.svg",
];

function BlogCoverImage({ src, alt }: { src: string; alt: string }) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const idx = FALLBACK_COVERS.indexOf(
      img.src.split(window.location.origin)[1],
    );
    const next = FALLBACK_COVERS[idx + 1];
    if (next) img.src = next;
  };
  return (
    <img
      src={src || FALLBACK_COVERS[0]}
      alt={alt}
      onError={handleError}
      className="w-full h-44 object-cover transition-smooth group-hover:scale-105"
    />
  );
}

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <Link
      to="/blogs/$id"
      params={{ id: blog.id.toString() }}
      data-ocid="blog-card-link"
    >
      <Card className="group overflow-hidden rounded-2xl shadow-card border-border/60 hover:shadow-elevated transition-smooth cursor-pointer h-full flex flex-col bg-card">
        <div className="overflow-hidden rounded-t-2xl">
          <BlogCoverImage src={blog.coverImageUrl} alt={blog.title} />
        </div>
        <div className="flex flex-col flex-1 p-4 gap-2">
          <div className="flex flex-wrap gap-1.5 min-h-[24px]">
            {blog.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs px-2 py-0.5 rounded-full font-medium"
              >
                #{tag}
              </Badge>
            ))}
          </div>
          <h3 className="font-display font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
            {blog.title}
          </h3>
          <div className="flex items-center justify-between mt-auto pt-2">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground truncate">
                by{" "}
                <span className="font-medium text-foreground/80">
                  {blog.authorName}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                {formatDate(blog.createdAt)}
              </p>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground shrink-0">
              <Heart className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">
                {blog.likeCount.toString()}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
