import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import type { AppTheme } from "../types";

const options: { value: AppTheme; icon: React.ReactNode; label: string }[] = [
  { value: "light", icon: <Sun size={15} />, label: "Light" },
  { value: "system", icon: <Monitor size={15} />, label: "System" },
  { value: "dark", icon: <Moon size={15} />, label: "Dark" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <fieldset
      aria-label="Theme selector"
      className="flex items-center gap-0.5 bg-muted rounded-full p-0.5 border-0 m-0"
    >
      {options.map((opt) => (
        <button
          type="button"
          key={opt.value}
          onClick={() => setTheme(opt.value)}
          aria-label={opt.label}
          aria-pressed={theme === opt.value}
          data-ocid={`theme-toggle-${opt.value}`}
          className={`
            flex items-center justify-center w-7 h-7 rounded-full transition-smooth
            ${
              theme === opt.value
                ? "bg-card text-foreground shadow-card"
                : "text-muted-foreground hover:text-foreground"
            }
          `}
        >
          {opt.icon}
        </button>
      ))}
    </fieldset>
  );
}
