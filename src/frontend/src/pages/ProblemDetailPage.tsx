import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BrainCircuit,
  CheckCircle2,
  Play,
  Send,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { CodeEditor } from "../components/CodeEditor";
import { DifficultyBadge } from "../components/DifficultyBadge";
import { ExplainCodePanel } from "../components/ExplainCodePanel";
import { SubmissionHistory } from "../components/SubmissionHistory";
import { Language } from "../types";
import type { Difficulty, Problem, RunCodeResult, Submission } from "../types";

const DEFAULT_CODE: Record<Language, string> = {
  [Language.cpp]:
    "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    \n    return 0;\n}",
  [Language.java]:
    "import java.util.*;\n\nclass Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}",
  [Language.python]:
    '# Write your solution here\n\ndef solution():\n    pass\n\nif __name__ == "__main__":\n    solution()',
  [Language.javascript]:
    "// Write your solution here\n\nfunction solution() {\n    \n}\n\nsolution();",
};

function ProblemSkeleton() {
  return (
    <div className="p-4 space-y-4">
      <Skeleton className="h-7 w-3/4 rounded-xl" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <Skeleton className="h-40 w-full rounded-xl" />
    </div>
  );
}

export default function ProblemDetailPage() {
  const { id } = useParams({ from: "/problems/$id" });
  const problemId = BigInt(id);
  const { actor, isFetching: actorFetching } = useActor(createActor);

  const [language, setLanguage] = useState<Language>(Language.javascript);
  const [code, setCode] = useState<string>(DEFAULT_CODE[Language.javascript]);
  const [runResult, setRunResult] = useState<RunCodeResult | null>(null);
  const [submitResult, setSubmitResult] = useState<Submission | null>(null);
  const [explainOpen, setExplainOpen] = useState(false);

  const { data: problem, isLoading: problemLoading } = useQuery<Problem | null>(
    {
      queryKey: ["problem", id],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getProblem(problemId);
      },
      enabled: !!actor && !actorFetching,
    },
  );

  const {
    data: submissions = [],
    isLoading: subsLoading,
    refetch: refetchSubs,
  } = useQuery<Submission[]>({
    queryKey: ["submissions", id],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSubmissionHistory(problemId);
    },
    enabled: !!actor && !actorFetching,
  });

  const { mutate: runCode, isPending: running } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.runCode({ code, language, problemId });
    },
    onSuccess: (result) => {
      setRunResult(result);
    },
    onError: () => toast.error("Failed to run code. Please try again."),
  });

  const { mutate: submitCode, isPending: submitting } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.submitCode({ code, language, problemId });
    },
    onSuccess: (result) => {
      setSubmitResult(result);
      refetchSubs();
      const passed = Number(result.passedTestCases);
      const total = Number(result.totalTestCases);
      if (result.status === "accepted") {
        toast.success(`All ${total} test cases passed! 🎉`);
      } else {
        toast.error(`${passed}/${total} test cases passed`);
      }
    },
    onError: () => toast.error("Submission failed. Please try again."),
  });

  if (problemLoading) {
    return (
      <div className="min-h-full bg-background">
        <ProblemSkeleton />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
        <div className="text-5xl mb-4">❓</div>
        <h2 className="text-lg font-semibold text-foreground">
          Problem not found
        </h2>
        <p className="text-sm text-muted-foreground mt-1 mb-5">
          This problem doesn't exist or has been removed.
        </p>
        <Link to="/problems">
          <Button type="button" variant="outline" className="rounded-xl">
            <ArrowLeft size={14} className="mr-2" />
            Back to Problems
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-background flex flex-col">
      {/* Header bar */}
      <div className="bg-card border-b border-border px-4 py-3 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Link to="/problems" aria-label="Back to problems">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-xl shrink-0"
            >
              <ArrowLeft size={16} />
            </Button>
          </Link>
          <h1 className="font-display font-bold text-base text-foreground truncate min-w-0 flex-1">
            {problem.title}
          </h1>
          <DifficultyBadge
            difficulty={problem.difficulty as Difficulty}
            className="shrink-0"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setExplainOpen(true)}
            className="rounded-xl h-8 px-3 text-xs shrink-0 gap-1.5 hidden sm:flex"
            data-ocid="open-explain-btn"
          >
            <BrainCircuit size={13} />
            AI Explain
          </Button>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full gap-0 lg:gap-4 px-0 lg:px-4 py-0 lg:py-4">
        {/* Left: Problem info */}
        <div className="lg:w-[45%] lg:min-w-0 flex flex-col">
          <Tabs defaultValue="description" className="flex-1 flex flex-col">
            <div className="bg-card border-b border-border lg:border lg:rounded-t-2xl px-4 pt-3">
              <TabsList className="bg-transparent h-9 gap-1 p-0">
                <TabsTrigger
                  value="description"
                  className="rounded-lg text-xs h-7 data-[state=active]:bg-muted"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="submissions"
                  className="rounded-lg text-xs h-7 data-[state=active]:bg-muted"
                  data-ocid="submissions-tab"
                >
                  Submissions ({submissions.length})
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent
              value="description"
              className="flex-1 m-0 border-0 outline-none"
            >
              <ScrollArea className="h-[calc(50vh-80px)] lg:h-[calc(100vh-160px)]">
                <div className="px-4 py-4 space-y-4 bg-card lg:rounded-b-2xl lg:border lg:border-t-0 lg:border-border">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {problem.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-full text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                    {problem.description}
                  </p>

                  {/* Example test cases */}
                  {problem.testCases.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-foreground">
                        Examples
                      </h3>
                      {problem.testCases.slice(0, 2).map((tc, i) => (
                        <Card
                          key={`tc-${String(problem.id)}-${i}`}
                          className="rounded-xl border-border bg-muted/40 p-3 space-y-2"
                        >
                          <p className="text-xs font-semibold text-muted-foreground">
                            Example {i + 1}
                          </p>
                          <div>
                            <span className="text-xs font-mono font-semibold text-foreground">
                              Input:{" "}
                            </span>
                            <span className="text-xs font-mono text-muted-foreground">
                              {tc.input}
                            </span>
                          </div>
                          <div>
                            <span className="text-xs font-mono font-semibold text-foreground">
                              Output:{" "}
                            </span>
                            <span className="text-xs font-mono text-muted-foreground">
                              {tc.expectedOutput}
                            </span>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent
              value="submissions"
              className="flex-1 m-0 border-0 outline-none"
            >
              <ScrollArea className="h-[calc(50vh-80px)] lg:h-[calc(100vh-160px)]">
                <div className="px-4 py-4 bg-card lg:rounded-b-2xl lg:border lg:border-t-0 lg:border-border">
                  <SubmissionHistory
                    submissions={submissions}
                    isLoading={subsLoading}
                  />
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right: Code editor + console */}
        <div className="flex-1 min-w-0 flex flex-col gap-3 px-4 lg:px-0 py-4 lg:py-0">
          {/* Editor */}
          <CodeEditor
            code={code}
            language={language}
            onChange={setCode}
            onLanguageChange={setLanguage}
            className="flex-1 min-h-[280px] lg:min-h-0"
          />

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => runCode()}
              disabled={running || submitting}
              className="rounded-xl gap-1.5"
              data-ocid="run-code-btn"
            >
              <Play size={13} />
              {running ? "Running…" : "Run Code"}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => submitCode()}
              disabled={running || submitting}
              className="rounded-xl gap-1.5"
              data-ocid="submit-code-btn"
            >
              <Send size={13} />
              {submitting ? "Submitting…" : "Submit"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setExplainOpen(true)}
              className="rounded-xl gap-1.5 sm:hidden ml-auto"
              data-ocid="open-explain-btn-mobile"
            >
              <BrainCircuit size={13} />
              AI Explain
            </Button>
          </div>

          {/* Console output */}
          {(runResult ?? submitResult) && (
            <Card
              className="rounded-2xl border-border bg-card overflow-hidden animate-slide-up"
              data-ocid="console-panel"
            >
              <div className="px-3 py-2 bg-muted/50 border-b border-border flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">
                  Console Output
                </span>
                {runResult && (
                  <Badge
                    variant="outline"
                    className={`text-xs rounded-full ${runResult.passed ? "border-emerald-500 text-emerald-600 dark:text-emerald-400" : "border-red-500 text-red-600 dark:text-red-400"}`}
                  >
                    {runResult.passed ? "Passed" : "Failed"}
                  </Badge>
                )}
                {submitResult && (
                  <div className="flex items-center gap-1.5 ml-auto">
                    {submitResult.status === "accepted" ? (
                      <CheckCircle2 size={14} className="text-emerald-500" />
                    ) : (
                      <XCircle size={14} className="text-red-500" />
                    )}
                    <span
                      className={`text-xs font-semibold ${submitResult.status === "accepted" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}
                    >
                      {Number(submitResult.passedTestCases)}/
                      {Number(submitResult.totalTestCases)} test cases
                    </span>
                  </div>
                )}
              </div>
              <ScrollArea className="max-h-40">
                <pre className="px-3 py-3 text-xs font-mono text-foreground whitespace-pre-wrap break-all">
                  {runResult?.output ?? ""}
                </pre>
              </ScrollArea>
            </Card>
          )}
        </div>
      </div>

      {/* AI Explain Panel */}
      <ExplainCodePanel
        code={code}
        language={language}
        isOpen={explainOpen}
        onClose={() => setExplainOpen(false)}
      />
    </div>
  );
}
