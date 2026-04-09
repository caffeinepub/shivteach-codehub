import { useEffect, useRef } from "react";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

// Minimal in-browser markdown → HTML renderer (no external deps)
function parseMarkdown(md: string): string {
  let html = md
    // Escape HTML entities first
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    // Fenced code blocks
    .replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => {
      const langAttr = lang ? ` data-lang="${lang}"` : "";
      return `<pre${langAttr}><code>${code.trimEnd()}</code></pre>`;
    })
    // Inline code
    .replace(/`([^`\n]+)`/g, "<code>$1</code>")
    // Headings
    .replace(/^#{6}\s+(.+)$/gm, "<h6>$1</h6>")
    .replace(/^#{5}\s+(.+)$/gm, "<h5>$1</h5>")
    .replace(/^#{4}\s+(.+)$/gm, "<h4>$1</h4>")
    .replace(/^#{3}\s+(.+)$/gm, "<h3>$1</h3>")
    .replace(/^#{2}\s+(.+)$/gm, "<h2>$1</h2>")
    .replace(/^#{1}\s+(.+)$/gm, "<h1>$1</h1>")
    // Bold + Italic
    .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    // Strikethrough
    .replace(/~~(.+?)~~/g, "<del>$1</del>")
    // Horizontal rule
    .replace(/^[-*_]{3,}$/gm, "<hr/>")
    // Blockquote
    .replace(/^&gt;\s*(.+)$/gm, "<blockquote>$1</blockquote>")
    // Images
    .replace(
      /!\[([^\]]*)\]\(([^)]+)\)/g,
      '<img src="$2" alt="$1" loading="lazy"/>',
    )
    // Links
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    // Unordered list items
    .replace(/^[-*+]\s+(.+)$/gm, "<li>$1</li>")
    // Ordered list items
    .replace(/^\d+\.\s+(.+)$/gm, "<oli>$1</oli>");

  // Wrap consecutive <li> in <ul>
  html = html.replace(/(<li>.*?<\/li>\n?)+/gs, (m) => `<ul>${m}</ul>`);
  // Wrap consecutive <oli> in <ol>
  html = html.replace(/<oli>/g, "<li>").replace(/<\/oli>/g, "</li>");
  html = html.replace(/(<li>.*?<\/li>\n?)+/gs, (m) => {
    if (m.includes("<ul>")) return m;
    return `<ol>${m}</ol>`;
  });

  // Paragraphs: wrap non-block lines
  const lines = html.split("\n");
  const result: string[] = [];
  let inBlock = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const isBlock = /^<(h[1-6]|ul|ol|li|pre|blockquote|hr|img|p)/.test(trimmed);
    if (!trimmed) {
      if (!inBlock) result.push("");
      inBlock = false;
      continue;
    }
    if (isBlock) {
      result.push(line);
      inBlock = true;
    } else {
      result.push(`<p>${line}</p>`);
      inBlock = false;
    }
  }

  return result.join("\n");
}

export function MarkdownRenderer({
  content,
  className = "",
}: MarkdownRendererProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = parseMarkdown(content);
    }
  }, [content]);

  return (
    <div
      ref={ref}
      className={[
        "prose-shivteach",
        "[&_h1]:text-3xl [&_h1]:font-display [&_h1]:font-bold [&_h1]:text-foreground [&_h1]:mb-4 [&_h1]:mt-8",
        "[&_h2]:text-2xl [&_h2]:font-display [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-3 [&_h2]:mt-6",
        "[&_h3]:text-xl [&_h3]:font-display [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mb-2 [&_h3]:mt-5",
        "[&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-foreground [&_h4]:mb-2 [&_h4]:mt-4",
        "[&_p]:text-foreground/85 [&_p]:leading-relaxed [&_p]:mb-4",
        "[&_a]:text-primary [&_a]:underline-offset-4 [&_a]:decoration-primary/40 [&_a:hover]:decoration-primary [&_a]:transition-colors",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_em]:italic [&_em]:text-foreground/80",
        "[&_del]:line-through [&_del]:text-muted-foreground",
        "[&_code]:bg-muted [&_code]:text-primary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:text-sm [&_code]:font-mono",
        "[&_pre]:bg-muted [&_pre]:rounded-xl [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:mb-4 [&_pre]:border [&_pre]:border-border",
        "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-foreground/90 [&_pre_code]:text-sm",
        "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-1",
        "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-1",
        "[&_li]:text-foreground/85 [&_li]:leading-relaxed",
        "[&_blockquote]:border-l-4 [&_blockquote]:border-primary/40 [&_blockquote]:pl-4 [&_blockquote]:py-1 [&_blockquote]:my-4 [&_blockquote]:text-muted-foreground [&_blockquote]:italic [&_blockquote]:bg-muted/40 [&_blockquote]:rounded-r-lg",
        "[&_hr]:border-border [&_hr]:my-8",
        "[&_img]:rounded-xl [&_img]:w-full [&_img]:object-cover [&_img]:my-4 [&_img]:shadow-card",
        className,
      ].join(" ")}
    />
  );
}
