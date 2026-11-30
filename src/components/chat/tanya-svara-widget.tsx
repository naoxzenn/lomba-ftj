import { useCallback, useEffect, useId, useRef, useState } from "react";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";
import { askSvara } from "@/lib/chat/ask-svara.server";
import type {
  AskSvaraRequest,
  AskSvaraServerResponse,
  MessageHistoryItem,
  Recommendation,
  SearchMode,
  Source,
} from "@/lib/chat/chat-types";
import { ChatSources } from "./chat-sources";
import { RecommendationCard } from "./recommendation-card";
import { MarkdownRenderer } from "./markdown-renderer";

export type ChatMessage = {
  id: string;
  role: "user" | "model";
  text: string;
  mode?: SearchMode;
  recommendations?: Recommendation[];
  sources?: Source[];
  error?: string;
  retryText?: string;
};

export type TanyaSvaraWidgetProps = {
  entered: boolean;
  onSelectHeritage?: (id: string) => void;
  onAsk?: (payload: AskSvaraRequest) => Promise<AskSvaraServerResponse>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const QUICK_PROMPTS = [
  "Ceritakan sejarah Keraton Kasunanan Surakarta.",
  "Apa makna batik klasik Solo?",
  "Rekomendasikan hidden gem coffee shop di Solo.",
];

const MAX_HISTORY_ITEMS = 20;

export function TanyaSvaraWidget({
  entered,
  onSelectHeritage,
  onAsk,
  open: openProp,
  onOpenChange,
}: TanyaSvaraWidgetProps) {
  const [isOpenInternal, setIsOpenInternal] = useState(false);
  const isOpen = openProp !== undefined ? openProp : isOpenInternal;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;
  const setIsOpen = useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      const next = typeof value === "function" ? value(isOpenRef.current) : value;
      if (onOpenChange) {
        onOpenChange(next);
      } else {
        setIsOpenInternal(next);
      }
    },
    [onOpenChange],
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const panelId = useId();
  const titleId = useId();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const submitRef = useRef<(rawText: string) => Promise<void>>(async () => {});

  // Focus management: fokus ke input saat dibuka, kembali ke launcher saat ditutup
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const frame = requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      launcherRef.current?.focus();
    }
    return undefined;
  }, [isOpen]);

  // Tutup panel dengan tombol Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  // Auto-scroll ke pesan terbaru di dalam area percakapan
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    function handleAskPlace(event: Event) {
      const customEvent = event as CustomEvent<{ prompt?: string }>;
      const prompt = customEvent.detail?.prompt;
      if (!prompt) return;
      setIsOpen(true);
      void submitRef.current(prompt);
    }
    window.addEventListener("svara:ask-place", handleAskPlace);
    return () => window.removeEventListener("svara:ask-place", handleAskPlace);
  }, [setIsOpen]);

  // Jangan tampilkan launcher maupun panel sebelum opening gate selesai
  if (!entered) {
    return null;
  }

  function buildHistoryPayload(currentMessages: ChatMessage[]): MessageHistoryItem[] {
    return currentMessages
      .filter((msg) => !msg.error && msg.text.trim().length > 0)
      .slice(-MAX_HISTORY_ITEMS)
      .map((msg) => ({
        role: msg.role,
        text: msg.text,
      }));
  }

  async function submitQuestion(
    rawText: string,
    options?: { isRetry?: boolean; retryId?: string },
  ) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const historySource = options?.isRetry
      ? messages.filter((m) => m.id !== options.retryId)
      : messages;

    const history = buildHistoryPayload(historySource);

    if (options?.isRetry && options.retryId) {
      setMessages((prev) => prev.filter((m) => m.id !== options.retryId));
    } else {
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: "user",
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
    }

    setIsLoading(true);

    try {
      const invokeServer = onAsk ?? ((data: AskSvaraRequest) => askSvara({ data }));
      const result = await invokeServer({
        message: trimmed,
        history,
      });

      if (result.ok) {
        const modelMessage: ChatMessage = {
          id: `model-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: "model",
          text: result.data.message,
          mode: result.data.mode,
          recommendations: result.data.recommendations,
          sources: result.data.sources,
        };
        setMessages((prev) => [...prev, modelMessage]);
      } else {
        const errorMessage: ChatMessage = {
          id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: "model",
          text: "",
          error: result.error,
          retryText: trimmed,
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch {
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: "model",
        text: "",
        error: "Tidak dapat terhubung ke Tanya Svāra. Silakan coba lagi.",
        retryText: trimmed,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitQuestion(input);
  }

  submitRef.current = (rawText: string) => submitQuestion(rawText);

  const trimmedLength = input.trim().length;
  const canSubmit = trimmedLength > 0 && trimmedLength <= 500 && !isLoading;

  return (
    <>
      {isOpen && (
        <section
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="svara-panel"
        >
          <header className="svara-panel-header">
            <div className="svara-header-identity">
              <span className="svara-header-emblem" aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <div>
                <h2 id={titleId} className="svara-header-title">
                  Tanya Svāra
                </h2>
                <p className="svara-header-subtitle">Pemandu Digital Surakarta</p>
              </div>
            </div>
            <button
              type="button"
              className="svara-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup panel chat"
            >
              <X size={16} />
            </button>
          </header>

          <div className="svara-messages" aria-live="polite" aria-busy={isLoading}>
            {messages.length === 0 ? (
              <div className="svara-empty-state">
                <p className="svara-empty-eyebrow">SUGENG RAWUH</p>
                <p className="svara-empty-text">
                  Tanyakan kisah keraton, makna batik klasik, atau rekomendasi sudut Surakarta untuk
                  perjalanan Anda.
                </p>
                <div className="svara-quick-prompts">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="svara-quick-btn"
                      onClick={() => void submitQuestion(prompt)}
                      disabled={isLoading}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.role === "user" ? "svara-msg svara-msg-user" : "svara-msg svara-msg-model"
                  }
                >
                  {msg.error ? (
                    <div className="svara-error-box" role="alert">
                      <p>{msg.error}</p>
                      {msg.retryText && (
                        <button
                          type="button"
                          className="svara-retry-btn"
                          onClick={() =>
                            void submitQuestion(msg.retryText!, {
                              isRetry: true,
                              retryId: msg.id,
                            })
                          }
                          disabled={isLoading}
                        >
                          <RotateCcw size={12} aria-hidden="true" />
                          <span>Coba lagi</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="svara-bubble">
                        {msg.role === "model" ? (
                          <MarkdownRenderer content={msg.text} />
                        ) : (
                          <p className="svara-bubble-text">{msg.text}</p>
                        )}
                      </div>
                      {msg.recommendations && msg.recommendations.length > 0 && (
                        <div className="svara-recs-list">
                          {msg.recommendations.map((rec, idx) => (
                            <RecommendationCard
                              key={`${msg.id}-rec-${rec.heritageId ?? rec.name}-${idx}`}
                              recommendation={rec}
                              onSelectHeritage={onSelectHeritage}
                            />
                          ))}
                        </div>
                      )}
                      {msg.sources && msg.sources.length > 0 && (
                        <ChatSources sources={msg.sources} />
                      )}
                    </>
                  )}
                </div>
              ))
            )}

            {isLoading && (
              <div className="svara-msg svara-msg-model">
                <div className="svara-loading-bubble" role="status">
                  <span className="svara-dot" aria-hidden="true" />
                  <span className="svara-dot" aria-hidden="true" />
                  <span className="svara-dot" aria-hidden="true" />
                  <span className="svara-loading-text">Svāra sedang menelusuri...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form className="svara-input-area" onSubmit={handleFormSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="svara-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaan tentang Surakarta..."
              aria-label="Pertanyaan untuk Tanya Svāra"
              maxLength={500}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="svara-send-btn"
              disabled={!canSubmit}
              aria-label="Kirim pertanyaan"
            >
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="svara-maskot-fab"
        aria-label={isOpen ? "Tutup Tanya Svāra" : "Buka Tanya Svāra"}
        aria-expanded={isOpen}
        aria-controls={panelId}
        title="Tanya Svāra — Pemandu Digital Surakarta"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? (
          <X size={22} />
        ) : (
          <>
            <img src="/image/maskot.webp" alt="" className="svara-maskot-img" />
            <span className="svara-maskot-tooltip" aria-hidden="true">
              Tanya Svāra
            </span>
          </>
        )}
      </button>
    </>
  );
}
