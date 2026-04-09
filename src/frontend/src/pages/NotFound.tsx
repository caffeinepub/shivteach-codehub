import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Code2, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-6 min-h-[60vh] p-8 text-center"
      data-ocid="not-found-page"
    >
      <div className="relative">
        <div className="text-[120px] font-display font-bold text-muted/30 leading-none select-none">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center shadow-elevated">
            <Code2 size={36} className="text-primary" />
          </div>
        </div>
      </div>

      <div className="max-w-sm">
        <h1 className="text-2xl font-display font-semibold text-foreground mb-2">
          Page not found
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Looks like this route doesn't exist. Double-check the URL or head back
          to the problems list.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button asChild variant="outline">
          <Link to="/problems" data-ocid="not-found-home-btn">
            <Home size={15} className="mr-1.5" />
            Back to Problems
          </Link>
        </Button>
        <Button asChild>
          <Link to="/blogs" data-ocid="not-found-blogs-btn">
            Explore Blog
          </Link>
        </Button>
      </div>
    </div>
  );
}
