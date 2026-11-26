import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, FormEvent } from 'react';
import { Coffee, RotateCcw, Send } from 'lucide-react';
import { SUGGESTED_QUESTIONS } from '../data/cafeKnowledge.ts';
import type { ChatMessage } from '../types/chat.ts';
import { MessageContent } from './MessageContent.tsx';

interface ChatPanelProps {
  messages: ChatMessage[];
  isTyping: boolean;
  errorMessage: string | null;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
}

export function ChatPanel({
  messages,
  isTyping,
  errorMessage,
  onSendMessage,
  onClearChat,
  inputRef,
}: ChatPanelProps) {
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isTyping]);

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canClear = messages.length > 1;

  return (
    <section
      aria-label="SmartAssist Chat Window"
      className="flex flex-col rounded-2xl border border-[#E2D5C1] bg-[#FFFDF9] overflow-hidden h-[calc(100dvh-140px)] min-h-[560px] max-h-[820px]"
    >
      {/* Chat Window Header */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E2D5C1] bg-[#FAF5ED] px-5 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#422618] text-[#FFFDF9]">
            <Coffee className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-semibold text-[#2C1810] leading-tight truncate">
              SmartAssist
            </h2>
            <p className="text-xs text-[#7A5B47] truncate">
              The Cozy Cup Virtual Assistant <span aria-hidden="true">·</span> Fictional Demo
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearChat}
          disabled={!canClear || isTyping}
          aria-label="Clear chat history"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D8C7B0] bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#422618] transition-colors hover:bg-[#F4EDE2] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Scrollable Chat History */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Conversation history"
        className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 space-y-4 chat-scroll bg-[#FFFDF9]"
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3 ${
                  isUser
                    ? 'bg-[#422618] text-[#FFFDF9] rounded-br-sm'
                    : 'bg-[#F4EDE2] text-[#2C1810] border border-[#E6DAC8] rounded-bl-sm'
                }`}
              >
                <MessageContent text={msg.content} />
              </div>
              <span className="mt-1 px-1 text-[11px] tabular-nums text-[#8B644B]">
                {isUser ? 'You' : 'SmartAssist'} <span aria-hidden="true">·</span> {msg.timestamp}
              </span>
            </div>
          );
        })}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex flex-col items-start" aria-label="SmartAssist is typing">
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#E6DAC8] bg-[#F4EDE2] px-4 py-3.5">
              <span className="typing-dot h-2 w-2 rounded-full bg-[#6B4A35]" />
              <span className="typing-dot h-2 w-2 rounded-full bg-[#6B4A35]" />
              <span className="typing-dot h-2 w-2 rounded-full bg-[#6B4A35]" />
              <span className="sr-only">SmartAssist is typing a reply...</span>
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-[#D8B4A0] bg-[#FDF4EF] px-4 py-3 text-xs text-[#7D2E18]"
          >
            {errorMessage}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Bar */}
      <div className="border-t border-[#EAE0D0] bg-[#FAF5ED]/75 px-4 py-3 sm:px-5">
        <p className="mb-2 text-xs font-medium text-[#7A5B47]">Suggested questions</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              disabled={isTyping}
              onClick={() => onSendMessage(question)}
              className="min-h-[36px] rounded-xl border border-[#DECDB6] bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#422618] transition-colors hover:bg-[#F1E6D6] hover:border-[#CBB496] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E]"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Input Composer */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-[#E2D5C1] bg-[#FAF5ED] p-3.5 sm:px-5 sm:py-4"
      >
        <div className="flex items-end gap-2.5">
          <div className="flex-1">
            <label htmlFor="chat-message-input" className="sr-only">
              Ask SmartAssist a question
            </label>
            <textarea
              id="chat-message-input"
              ref={inputRef}
              rows={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about our menu, drinks, prices, hours, or ordering..."
              disabled={isTyping}
              className="w-full resize-none rounded-xl border border-[#D8C7B0] bg-[#FFFDF9] px-4 py-3 text-sm text-[#2C1810] placeholder:text-[#9A7A63] focus:border-[#5A351E] focus:outline-none focus:ring-2 focus:ring-[#5A351E]/25 disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={!draft.trim() || isTyping}
            aria-label="Send message"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#422618] px-5 py-2.5 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#2C1810] disabled:bg-[#B8A392] disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5ED]"
          >
            <span>Send</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-[11px] text-[#8B644B]">
          Press Enter to send <span aria-hidden="true">·</span> Shift+Enter for a new line{' '}
          <span aria-hidden="true">·</span> Sample fictional cafe information
        </p>
      </form>
    </section>
  );
}
