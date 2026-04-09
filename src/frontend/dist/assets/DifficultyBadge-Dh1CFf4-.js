import { D as Difficulty, j as jsxRuntimeExports, a as cn } from "./index-BiCQkVgh.js";
import { B as Badge } from "./badge-DCvABQEj.js";
const difficultyConfig = {
  [Difficulty.easy]: {
    label: "Easy",
    style: {
      background: "color-mix(in oklch, var(--color-success, oklch(0.72 0.17 155)) 15%, transparent)",
      color: "color-mix(in oklch, var(--color-success, oklch(0.55 0.17 155)) 100%, transparent)",
      borderColor: "color-mix(in oklch, var(--color-success, oklch(0.62 0.17 155)) 35%, transparent)"
    }
  },
  [Difficulty.medium]: {
    label: "Medium",
    style: {
      background: "color-mix(in oklch, oklch(0.72 0.18 52) 15%, transparent)",
      color: "oklch(0.62 0.18 52)",
      borderColor: "color-mix(in oklch, oklch(0.62 0.18 52) 35%, transparent)"
    }
  },
  [Difficulty.hard]: {
    label: "Hard",
    style: {
      background: "color-mix(in oklch, var(--destructive) 15%, transparent)",
      color: "var(--destructive)",
      borderColor: "color-mix(in oklch, var(--destructive) 35%, transparent)"
    }
  }
};
function DifficultyBadge({
  difficulty,
  className
}) {
  const config = difficultyConfig[difficulty] ?? difficultyConfig[Difficulty.easy];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: cn(
        "text-xs font-semibold px-2 py-0.5 rounded-full border",
        className
      ),
      style: config.style,
      children: config.label
    }
  );
}
export {
  DifficultyBadge as D
};
