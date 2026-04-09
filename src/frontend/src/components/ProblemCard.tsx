import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ProblemSummary } from "../types";
import { DifficultyBadge } from "./DifficultyBadge";

interface ProblemCardProps {
  problem: ProblemSummary;
  index: number;
}

export function ProblemCard({ problem, index }: ProblemCardProps) {
  return (
    <Link
      to="/problems/$id"
      params={{ id: String(problem.id) }}
      data-ocid="problem-card"
      className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
    >
      <Card
        className={cn(
          "group flex items-center gap-4 px-4 py-3.5 rounded-2xl border border-border",
          "shadow-card hover:shadow-elevated transition-smooth cursor-pointer",
          "hover:border-primary/40 bg-card",
          "animate-slide-up",
        )}
        style={{ animationDelay: `${index * 40}ms` }}
      >
        {/* Index */}
        <span className="text-sm font-mono text-muted-foreground w-8 shrink-0 text-right">
          {index + 1}
        </span>

        {/* Title + Tags */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors duration-200">
            {problem.title}
          </p>
          {problem.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {problem.tags.slice(0, 4).map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs px-2 py-0 rounded-full font-normal"
                >
                  {tag}
                </Badge>
              ))}
              {problem.tags.length > 4 && (
                <span className="text-xs text-muted-foreground self-center">
                  +{problem.tags.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Difficulty + Arrow */}
        <div className="flex items-center gap-2 shrink-0">
          <DifficultyBadge difficulty={problem.difficulty} />
          <ChevronRight
            size={16}
            className="text-muted-foreground group-hover:text-primary transition-colors duration-200 -translate-x-1 group-hover:translate-x-0 transition-transform"
          />
        </div>
      </Card>
    </Link>
  );
}
