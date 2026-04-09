import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Code2, Filter, Search, X } from "lucide-react";
import { useState } from "react";
import { createActor } from "../backend";
import { ProblemCard } from "../components/ProblemCard";
import { Difficulty } from "../types";
import type { ProblemSummary } from "../types";

const DIFFICULTY_FILTERS: Array<{ label: string; value: Difficulty | null }> = [
  { label: "All", value: null },
  { label: "Easy", value: Difficulty.easy },
  { label: "Medium", value: Difficulty.medium },
  { label: "Hard", value: Difficulty.hard },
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
  "Queue",
];

const SKELETON_IDS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

export default function ProblemsPage() {
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const { data: problems = [], isLoading } = useQuery<ProblemSummary[]>({
    queryKey: ["problems", difficulty, activeTag],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProblems(difficulty, activeTag);
    },
    enabled: !!actor && !actorFetching,
    staleTime: 30_000,
  });

  const filtered = search.trim()
    ? problems.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      )
    : problems;

  const counts = {
    easy: problems.filter((p) => p.difficulty === Difficulty.easy).length,
    medium: problems.filter((p) => p.difficulty === Difficulty.medium).length,
    hard: problems.filter((p) => p.difficulty === Difficulty.hard).length,
  };

  function clearFilters() {
    setDifficulty(null);
    setActiveTag(null);
    setSearch("");
  }

  const hasFilters =
    difficulty !== null || activeTag !== null || search.trim() !== "";

  return (
    <div className="min-h-full bg-background">
      {/* Hero bar */}
      <div className="bg-card border-b border-border px-4 py-5 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
              <Code2 size={16} className="text-primary" />
            </div>
            <h1 className="font-display font-bold text-xl text-foreground">
              Problems
            </h1>
          </div>
          <p className="text-xs text-muted-foreground ml-11">
            {isLoading
              ? "Loading…"
              : `${problems.length} problems · ${counts.easy} easy · ${counts.medium} medium · ${counts.hard} hard`}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-5 md:px-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search problems…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-xl bg-card"
            data-ocid="problem-search"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Difficulty filter */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter size={14} className="text-muted-foreground" />
          {DIFFICULTY_FILTERS.map(({ label, value }) => (
            <Button
              key={label}
              type="button"
              variant={difficulty === value ? "default" : "outline"}
              size="sm"
              onClick={() => setDifficulty(value)}
              className="rounded-full h-7 px-3 text-xs"
              data-ocid={`difficulty-filter-${label.toLowerCase()}`}
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Tag filter */}
        <div className="flex flex-wrap gap-1.5">
          {ALL_TAGS.map((tag) => (
            <Badge
              key={tag}
              variant={activeTag === tag ? "default" : "secondary"}
              className="cursor-pointer rounded-full text-xs transition-smooth hover:opacity-80 select-none"
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              data-ocid={`tag-filter-${tag.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Clear filters */}
        {hasFilters && (
          <div className="flex items-center gap-2 animate-fade-in">
            <span className="text-xs text-muted-foreground">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-6 px-2 text-xs rounded-full text-muted-foreground hover:text-foreground"
            >
              <X size={11} className="mr-1" />
              Clear filters
            </Button>
          </div>
        )}

        {/* Problem list */}
        {isLoading ? (
          <div className="space-y-2">
            {SKELETON_IDS.map((id) => (
              <Skeleton key={id} className="h-16 w-full rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid="problems-empty"
            className="flex flex-col items-center justify-center py-16 text-center animate-fade-in"
          >
            <div className="text-5xl mb-4">🔍</div>
            <p className="font-semibold text-foreground">No problems found</p>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              Try adjusting your search or filters
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="rounded-full"
            >
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((problem, i) => (
              <ProblemCard
                key={String(problem.id)}
                problem={problem}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
