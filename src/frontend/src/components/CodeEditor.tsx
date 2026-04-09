import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Copy, RotateCcw } from "lucide-react";
import { useRef } from "react";
import { toast } from "sonner";
import { Language } from "../types";

const LANGUAGE_LABELS: Record<Language, string> = {
  [Language.cpp]: "C++",
  [Language.java]: "Java",
  [Language.python]: "Python",
  [Language.javascript]: "JavaScript",
};

const LANGUAGE_PLACEHOLDERS: Record<Language, string> = {
  [Language.cpp]: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // Write your solution here
    
    return 0;
}`,
  [Language.java]: `import java.util.*;

class Solution {
    public static void main(String[] args) {
        // Write your solution here
    }
}`,
  [Language.python]: `# Write your solution here

def solution():
    pass

if __name__ == "__main__":
    solution()`,
  [Language.javascript]: `// Write your solution here

function solution() {
    
}

solution();`,
};

interface CodeEditorProps {
  code: string;
  language: Language;
  onChange: (code: string) => void;
  onLanguageChange: (lang: Language) => void;
  className?: string;
}

export function CodeEditor({
  code,
  language,
  onChange,
  onLanguageChange,
  className,
}: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newCode = `${code.substring(0, start)}  ${code.substring(end)}`;
      onChange(newCode);
      requestAnimationFrame(() => {
        el.selectionStart = start + 2;
        el.selectionEnd = start + 2;
      });
    }
  }

  function handleCopy() {
    navigator.clipboard.writeText(code);
    toast.success("Code copied to clipboard");
  }

  function handleReset() {
    onChange(LANGUAGE_PLACEHOLDERS[language]);
  }

  function handleLanguageChange(val: string) {
    const lang = val as Language;
    onLanguageChange(lang);
    onChange(LANGUAGE_PLACEHOLDERS[lang]);
  }

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl overflow-hidden border border-border bg-card",
        className,
      )}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-muted/50 border-b border-border gap-2">
        <Select value={language} onValueChange={handleLanguageChange}>
          <SelectTrigger
            className="w-36 h-7 text-xs rounded-lg border-border bg-card"
            data-ocid="language-selector"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.values(Language).map((lang) => (
              <SelectItem key={lang} value={lang} className="text-xs">
                {LANGUAGE_LABELS[lang]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-1 ml-auto">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-lg"
            onClick={handleReset}
            title="Reset to template"
            data-ocid="reset-code-btn"
          >
            <RotateCcw size={13} />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 rounded-lg"
            onClick={handleCopy}
            title="Copy code"
            data-ocid="copy-code-btn"
          >
            <Copy size={13} />
          </Button>
        </div>
      </div>

      {/* Editor area */}
      <div className="relative flex-1">
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          data-ocid="code-textarea"
          className={cn(
            "w-full h-full min-h-[320px] resize-none font-mono text-sm leading-relaxed",
            "bg-transparent text-foreground p-4 outline-none",
            "placeholder:text-muted-foreground",
          )}
          placeholder={LANGUAGE_PLACEHOLDERS[language]}
          aria-label="Code editor"
        />
        {/* Line count overlay */}
        <div
          aria-hidden
          className="absolute left-0 top-0 p-4 pointer-events-none select-none"
        >
          <div className="font-mono text-sm leading-relaxed text-muted-foreground/40 text-right w-8 -ml-4 mr-2">
            {code.split("\n").map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable line indices
              <div key={i}>{i + 1}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
