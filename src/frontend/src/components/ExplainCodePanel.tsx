import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { BrainCircuit, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { Language } from "../types";

interface ExplainCodePanelProps {
  code: string;
  language: Language;
  isOpen: boolean;
  onClose: () => void;
}

const LANGUAGE_LABELS: Record<Language, string> = {
  [Language.cpp]: "C++",
  [Language.java]: "Java",
  [Language.python]: "Python",
  [Language.javascript]: "JavaScript",
};

export function ExplainCodePanel({
  code,
  language,
  isOpen,
  onClose,
}: ExplainCodePanelProps) {
  const { actor } = useActor(createActor);
  const [explanation, setExplanation] = useState<string | null>(null);

  const { mutate: explain, isPending } = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.explainCode({ code, language });
      return res.explanation;
    },
    onSuccess: (text) => {
      setExplanation(text);
    },
    onError: (err) => {
      toast.error("Could not get explanation. Please try again.");
      console.error(err);
    },
  });

  function handleExplain() {
    if (!code.trim()) {
      toast.warning("Write some code first!");
      return;
    }
    setExplanation(null);
    explain();
  }

  function handleClose() {
    onClose();
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 animate-fade-in"
          onClick={handleClose}
          onKeyDown={(e) => e.key === "Escape" && handleClose()}
          role="button"
          tabIndex={-1}
          aria-label="Close panel"
        />
      )}

      {/* Slide-out panel */}
      <aside
        data-ocid="explain-panel"
        aria-label="AI Code Explanation"
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-sm z-50 flex flex-col",
          "bg-card border-l border-border shadow-elevated",
          "transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-border shrink-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary/10">
            <BrainCircuit size={16} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-foreground">
              AI Explanation
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {LANGUAGE_LABELS[language]} · Powered by AI
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-xl shrink-0"
            onClick={handleClose}
            aria-label="Close explanation panel"
            data-ocid="close-explain-panel"
          >
            <X size={16} />
          </Button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 px-4 py-4">
          {isPending && (
            <div className="space-y-3 animate-fade-in">
              <Skeleton className="h-4 w-full rounded-lg" />
              <Skeleton className="h-4 w-5/6 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-lg" />
              <Skeleton className="h-4 w-4/5 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4 rounded-lg" />
            </div>
          )}

          {!isPending && explanation && (
            <div className="animate-fade-in">
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                {explanation}
              </p>
            </div>
          )}

          {!isPending && !explanation && (
            <div className="flex flex-col items-center justify-center h-48 text-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <BrainCircuit size={24} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Ready to explain
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Click the button below to get an AI-powered explanation of
                  your code
                </p>
              </div>
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-border shrink-0">
          <Button
            type="button"
            onClick={handleExplain}
            disabled={isPending || !code.trim()}
            className="w-full rounded-xl"
            data-ocid="explain-code-btn"
          >
            <BrainCircuit size={15} className="mr-2" />
            {isPending ? "Analyzing…" : "Explain My Code"}
          </Button>
        </div>
      </aside>
    </>
  );
}
