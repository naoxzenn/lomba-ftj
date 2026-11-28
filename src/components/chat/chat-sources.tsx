import { ExternalLink } from "lucide-react";
import type { Source } from "@/lib/chat/chat-types";

type ChatSourcesProps = {
  sources: Source[];
};

export function ChatSources({ sources }: ChatSourcesProps) {
  if (sources.length === 0) {
    return null;
  }

  return (
    <div className="svara-sources">
      <p className="svara-sources-label">Sumber rujukan</p>
      <ul className="svara-sources-list">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="svara-source-link"
            >
              <ExternalLink size={11} aria-hidden="true" />
              <span>{source.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
