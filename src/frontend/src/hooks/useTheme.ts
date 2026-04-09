import { useTheme as useNextTheme } from "next-themes";
import type { AppTheme } from "../types";

export function useTheme() {
  const { theme, setTheme, resolvedTheme } = useNextTheme();

  return {
    theme: (theme as AppTheme) ?? "system",
    resolvedTheme: resolvedTheme as "light" | "dark" | undefined,
    setTheme: (t: AppTheme) => setTheme(t),
    isDark: resolvedTheme === "dark",
  };
}
