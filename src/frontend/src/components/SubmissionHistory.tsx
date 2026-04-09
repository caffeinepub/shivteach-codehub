import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Language, type Submission, SubmissionStatus } from "../types";

interface SubmissionHistoryProps {
  submissions: Submission[];
  isLoading: boolean;
}

const LANGUAGE_LABELS: Record<Language, string> = {
  [Language.cpp]: "C++",
  [Language.java]: "Java",
  [Language.python]: "Python",
  [Language.javascript]: "JavaScript",
};

const STATUS_CONFIG: Record<
  SubmissionStatus,
  { label: string; icon: React.ReactNode; className: string }
> = {
  [SubmissionStatus.accepted]: {
    label: "Accepted",
    icon: <CheckCircle2 size={14} style={{ color: "oklch(0.55 0.17 155)" }} />,
    className: "[color:oklch(0.55_0.17_155)]",
  },
  [SubmissionStatus.wrongAnswer]: {
    label: "Wrong Answer",
    icon: <XCircle size={14} className="text-destructive" />,
    className: "text-destructive",
  },
  [SubmissionStatus.timeLimitExceeded]: {
    label: "Time Limit Exceeded",
    icon: <Clock size={14} style={{ color: "oklch(0.62 0.18 52)" }} />,
    className: "[color:oklch(0.62_0.18_52)]",
  },
  [SubmissionStatus.compilationError]: {
    label: "Compilation Error",
    icon: <XCircle size={14} className="text-destructive" />,
    className: "text-destructive",
  },
};

function formatDate(ts: bigint): string {
  const date = new Date(Number(ts) / 1_000_000);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function SubmissionHistory({
  submissions,
  isLoading,
}: SubmissionHistoryProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (submissions.length === 0) {
    return (
      <div
        data-ocid="submissions-empty"
        className="flex flex-col items-center justify-center py-10 text-center"
      >
        <div className="text-4xl mb-3">📋</div>
        <p className="text-sm font-medium text-foreground">
          No submissions yet
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Submit your code to see your history here
        </p>
      </div>
    );
  }

  return (
    <Accordion type="single" collapsible className="space-y-2">
      {submissions.map((sub, i) => {
        const status =
          STATUS_CONFIG[sub.status] ??
          STATUS_CONFIG[SubmissionStatus.wrongAnswer];
        const lang = LANGUAGE_LABELS[sub.language] ?? sub.language;
        return (
          <AccordionItem
            key={String(sub.id)}
            value={String(sub.id)}
            data-ocid={`submission-item-${i}`}
            className="border border-border rounded-xl overflow-hidden bg-card"
          >
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/40 transition-smooth [&>svg]:shrink-0">
              <div className="flex items-center gap-3 w-full text-left min-w-0">
                {status.icon}
                <span
                  className={cn(
                    "text-sm font-semibold shrink-0",
                    status.className,
                  )}
                >
                  {status.label}
                </span>
                <Badge
                  variant="outline"
                  className="text-xs rounded-full shrink-0"
                >
                  {lang}
                </Badge>
                <span className="text-xs text-muted-foreground ml-auto shrink-0 pr-2">
                  {Number(sub.passedTestCases)}/{Number(sub.totalTestCases)}{" "}
                  passed
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-3 pt-1">
              <div className="text-xs text-muted-foreground mb-2">
                {formatDate(sub.submittedAt)}
              </div>
              <pre className="bg-muted/60 rounded-xl p-3 text-xs font-mono overflow-x-auto text-foreground whitespace-pre-wrap break-all">
                {sub.code}
              </pre>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
