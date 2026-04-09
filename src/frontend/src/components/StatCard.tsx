import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  accent?: "primary" | "success" | "warning" | "danger";
  delay?: number;
}

const accentMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success:
    "[background:color-mix(in_oklch,oklch(0.72_0.17_155)_15%,transparent)] [color:oklch(0.55_0.17_155)]",
  warning:
    "[background:color-mix(in_oklch,oklch(0.72_0.18_52)_15%,transparent)] [color:oklch(0.62_0.18_52)]",
  danger: "bg-destructive/10 text-destructive",
};

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = "primary",
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="flex items-center gap-4 p-4 rounded-2xl shadow-card border-border bg-card transition-smooth hover:shadow-elevated">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accentMap[accent]}`}
        >
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <p className="text-2xl font-display font-bold text-foreground leading-tight">
            {value}
          </p>
          <p className="text-xs text-muted-foreground truncate mt-0.5">
            {label}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
