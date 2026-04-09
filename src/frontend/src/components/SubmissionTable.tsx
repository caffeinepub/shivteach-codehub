import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AlertTriangle, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Language, SubmissionStatus } from "../types";
import type { Submission } from "../types";

interface SubmissionTableProps {
  submissions: Submission[];
  isLoading?: boolean;
  problemNames?: Record<string, string>;
}

const statusConfig = {
  [SubmissionStatus.accepted]: {
    label: "Accepted",
    className:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    Icon: CheckCircle2,
  },
  [SubmissionStatus.wrongAnswer]: {
    label: "Wrong Answer",
    className: "bg-destructive/10 text-destructive border-destructive/20",
    Icon: XCircle,
  },
  [SubmissionStatus.timeLimitExceeded]: {
    label: "Time Limit",
    className:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    Icon: Clock,
  },
  [SubmissionStatus.compilationError]: {
    label: "Compile Error",
    className:
      "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    Icon: AlertTriangle,
  },
};

const langLabel: Record<Language, string> = {
  [Language.cpp]: "C++",
  [Language.java]: "Java",
  [Language.python]: "Python",
  [Language.javascript]: "JavaScript",
};

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const skeletonRows = ["sr-1", "sr-2", "sr-3", "sr-4", "sr-5"];

export function SubmissionTable({
  submissions,
  isLoading,
  problemNames = {},
}: SubmissionTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {skeletonRows.map((id) => (
          <Skeleton key={id} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (submissions.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 gap-3 text-center"
        data-ocid="submissions-empty"
      >
        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
          <CheckCircle2 size={24} className="text-muted-foreground" />
        </div>
        <p className="text-base font-display font-semibold text-foreground">
          No submissions yet
        </p>
        <p className="text-sm text-muted-foreground max-w-xs">
          Solve coding problems to see your submission history here.
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl border border-border overflow-hidden shadow-card"
      data-ocid="submissions-table"
    >
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="font-semibold text-foreground">
              Problem
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Language
            </TableHead>
            <TableHead className="font-semibold text-foreground">
              Status
            </TableHead>
            <TableHead className="font-semibold text-foreground text-right">
              Date
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {submissions.map((s) => {
            const sc =
              statusConfig[s.status] ??
              statusConfig[SubmissionStatus.wrongAnswer];
            const StatusIcon = sc.Icon;
            const problemName =
              problemNames[s.problemId.toString()] ?? `Problem #${s.problemId}`;
            return (
              <TableRow
                key={s.id.toString()}
                className="hover:bg-muted/30 transition-colors"
                data-ocid="submission-row"
              >
                <TableCell className="font-medium text-foreground truncate max-w-[160px]">
                  {problemName}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className="font-mono text-xs rounded-lg"
                  >
                    {langLabel[s.language] ?? s.language}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg border ${sc.className}`}
                  >
                    <StatusIcon size={12} />
                    {sc.label}
                  </span>
                </TableCell>
                <TableCell className="text-right text-sm text-muted-foreground tabular-nums">
                  {formatDate(s.submittedAt)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
