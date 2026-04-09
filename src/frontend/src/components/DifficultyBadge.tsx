import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Difficulty } from "../types";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  className?: string;
}

const difficultyConfig: Record<
  Difficulty,
  { label: string; style: React.CSSProperties }
> = {
  [Difficulty.easy]: {
    label: "Easy",
    style: {
      background:
        "color-mix(in oklch, var(--color-success, oklch(0.72 0.17 155)) 15%, transparent)",
      color:
        "color-mix(in oklch, var(--color-success, oklch(0.55 0.17 155)) 100%, transparent)",
      borderColor:
        "color-mix(in oklch, var(--color-success, oklch(0.62 0.17 155)) 35%, transparent)",
    },
  },
  [Difficulty.medium]: {
    label: "Medium",
    style: {
      background: "color-mix(in oklch, oklch(0.72 0.18 52) 15%, transparent)",
      color: "oklch(0.62 0.18 52)",
      borderColor: "color-mix(in oklch, oklch(0.62 0.18 52) 35%, transparent)",
    },
  },
  [Difficulty.hard]: {
    label: "Hard",
    style: {
      background: "color-mix(in oklch, var(--destructive) 15%, transparent)",
      color: "var(--destructive)",
      borderColor: "color-mix(in oklch, var(--destructive) 35%, transparent)",
    },
  },
};

export function DifficultyBadge({
  difficulty,
  className,
}: DifficultyBadgeProps) {
  const config =
    difficultyConfig[difficulty] ?? difficultyConfig[Difficulty.easy];
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-xs font-semibold px-2 py-0.5 rounded-full border",
        className,
      )}
      style={config.style}
    >
      {config.label}
    </Badge>
  );
}
