import React from "react";
import { normalizeMarkdown, sanitizeUrl } from "./markdown-utils";

/**
 * Tokenizer inline sederhana dan aman untuk:
 * - bold (**teks**)
 * - italic (*teks* atau _teks_)
 * - link ([teks](url))
 * - code (`code`)
 * Tanpa dangerouslySetInnerHTML, murni elemen React.
 */
function renderInlineMarkdown(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIndex = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    const matchIndex = match.index;

    // Teks biasa sebelum token
    if (matchIndex > lastIndex) {
      nodes.push(
        <React.Fragment key={`text-${keyIndex++}`}>
          {text.slice(lastIndex, matchIndex)}
        </React.Fragment>,
      );
    }

    const fullMatch = match[0];

    if (fullMatch.startsWith("[") && match[2] && match[3]) {
      // Link [text](url)
      const linkText = match[2];
      const linkUrl = sanitizeUrl(match[3]);

      if (linkUrl) {
        nodes.push(
          <a
            key={`link-${keyIndex++}`}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="svara-md-link"
          >
            {linkText}
          </a>,
        );
      } else {
        nodes.push(<span key={`link-raw-${keyIndex++}`}>{linkText}</span>);
      }
    } else if (fullMatch.startsWith("**") && match[4]) {
      // Bold **text**
      nodes.push(
        <strong key={`bold-${keyIndex++}`} className="svara-md-bold">
          {match[4]}
        </strong>,
      );
    } else if (fullMatch.startsWith("*") && match[5]) {
      // Italic *text*
      nodes.push(
        <em key={`italic-${keyIndex++}`} className="svara-md-italic">
          {match[5]}
        </em>,
      );
    } else if (fullMatch.startsWith("`") && match[6]) {
      // Code `code`
      nodes.push(
        <code key={`code-${keyIndex++}`} className="svara-md-code">
          {match[6]}
        </code>,
      );
    }

    lastIndex = matchIndex + fullMatch.length;
  }

  // Sisa teks biasa setelah token terakhir
  if (lastIndex < text.length) {
    nodes.push(<React.Fragment key={`text-${keyIndex++}`}>{text.slice(lastIndex)}</React.Fragment>);
  }

  return nodes.length > 0 ? nodes : [text];
}

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Komponen Renderer Markdown terstruktur & aman (XSS-safe, tanpa dangerouslySetInnerHTML).
 * Mendukung:
 * - Paragraf
 * - Headings (#, ##, ###)
 * - Blockquote (>)
 * - Unordered list (- atau *)
 * - Ordered list (1., 2., dll)
 * - Bold, italic, link, inline code
 */
export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = "" }) => {
  const normalized = normalizeMarkdown(content);

  // Pisahkan blok berdasarkan double newline
  const blocks = normalized.split(/\n\s*\n/);

  return (
    <div className={`svara-markdown-content ${className}`.trim()}>
      {blocks.map((block, blockIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        // Cek Heading 1, 2, 3
        if (trimmed.startsWith("### ")) {
          return (
            <h4 key={`h3-${blockIdx}`} className="svara-md-h3">
              {renderInlineMarkdown(trimmed.slice(4))}
            </h4>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h3 key={`h2-${blockIdx}`} className="svara-md-h2">
              {renderInlineMarkdown(trimmed.slice(3))}
            </h3>
          );
        }
        if (trimmed.startsWith("# ")) {
          return (
            <h2 key={`h1-${blockIdx}`} className="svara-md-h1">
              {renderInlineMarkdown(trimmed.slice(2))}
            </h2>
          );
        }

        // Cek Blockquote
        if (trimmed.startsWith("> ")) {
          const quoteLines = trimmed
            .split("\n")
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ");
          return (
            <blockquote key={`quote-${blockIdx}`} className="svara-md-blockquote">
              {renderInlineMarkdown(quoteLines)}
            </blockquote>
          );
        }

        // Cek Unordered list
        const lines = trimmed.split("\n");
        const isUnordered = lines.every((line) => /^\s*[-*]\s+/.test(line));
        if (isUnordered) {
          return (
            <ul key={`ul-${blockIdx}`} className="svara-md-ul">
              {lines.map((line, lineIdx) => {
                const itemContent = line.replace(/^\s*[-*]\s+/, "");
                return (
                  <li key={`li-${blockIdx}-${lineIdx}`} className="svara-md-li">
                    {renderInlineMarkdown(itemContent)}
                  </li>
                );
              })}
            </ul>
          );
        }

        // Cek Ordered list
        const isOrdered = lines.every((line) => /^\s*\d+\.\s+/.test(line));
        if (isOrdered) {
          return (
            <ol key={`ol-${blockIdx}`} className="svara-md-ol">
              {lines.map((line, lineIdx) => {
                const itemContent = line.replace(/^\s*\d+\.\s+/, "");
                return (
                  <li key={`oli-${blockIdx}-${lineIdx}`} className="svara-md-li">
                    {renderInlineMarkdown(itemContent)}
                  </li>
                );
              })}
            </ol>
          );
        }

        // Paragraf biasa
        return (
          <p key={`p-${blockIdx}`} className="svara-md-p">
            {lines.map((line, lineIdx) => (
              <React.Fragment key={`line-${blockIdx}-${lineIdx}`}>
                {renderInlineMarkdown(line)}
                {lineIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
};
