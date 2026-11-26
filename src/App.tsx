import { useEffect, useRef, useState } from 'react';
import { CafeShowcasePanel } from './components/CafeShowcasePanel.tsx';
import { ChatPanel } from './components/ChatPanel.tsx';
import { Header } from './components/Header.tsx';
import { WELCOME_MESSAGE } from './data/cafeKnowledge.ts';
import type { ChatMessage, GuideTab } from './types/chat.ts';

const STORAGE_KEY = 'cozy_cup_smartassist_chennai_v1';

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome-msg',
    role: 'assistant',
    content: WELCOME_MESSAGE,
    timestamp: formatTimeNow(),
  };
}

function loadSessionMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [createWelcomeMessage()];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as ChatMessage[];
    }
  } catch {
    // Ignore sessionStorage errors in restricted frames
  }
  return [createWelcomeMessage()];
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSessionMessages());
  const [isTyping, setIsTyping] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeGuideTab, setActiveGuideTab] = useState<GuideTab>('menu');
  const [mobileView, setMobileView] = useState<'chat' | 'guide'>('chat');

  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  const handleSendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    setErrorMessage(null);
    setMobileView('chat');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'user',
      content: text,
      timestamp: formatTimeNow(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Could not retrieve a response from SmartAssist.');
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'assistant',
        content: data.reply,
        timestamp: formatTimeNow(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Connection interrupted. Please send your message again.';
      setErrorMessage(msg);
    } finally {
      setIsTyping(false);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  const handleClearChat = () => {
    const reset = [createWelcomeMessage()];
    setMessages(reset);
    setErrorMessage(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    inputRef.current?.focus();
  };

  const handleNavigateSection = (tab: GuideTab, targetView: 'chat' | 'guide') => {
    setActiveGuideTab(tab);
    setMobileView(targetView);
  };

  const handleFocusChat = () => {
    setMobileView('chat');
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF5ED] text-[#2C1810]">
      <Header
        onNavigateSection={handleNavigateSection}
        onFocusChat={handleFocusChat}
      />

      {/* Mobile View Switcher (visible below lg) */}
      <div className="lg:hidden border-b border-[#E2D5C1] bg-[#FAF5ED] px-4 py-2.5">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-1.5 rounded-xl bg-[#EDE2D2] p-1">
          <button
            type="button"
            onClick={() => setMobileView('chat')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              mobileView === 'chat'
                ? 'bg-[#FFFDF9] text-[#2C1810] shadow-xs'
                : 'text-[#6B4A35]'
            }`}
          >
            Chat Assistant
          </button>
          <button
            type="button"
            onClick={() => setMobileView('guide')}
            className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              mobileView === 'guide'
                ? 'bg-[#FFFDF9] text-[#2C1810] shadow-xs'
                : 'text-[#6B4A35]'
            }`}
          >
            Menu & Cafe Info
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Cafe Guide & Sample Menu (Left 5 columns on desktop) */}
          <div
            className={`lg:col-span-5 ${
              mobileView === 'guide' ? 'block' : 'hidden lg:block'
            }`}
          >
            <CafeShowcasePanel
              activeTab={activeGuideTab}
              onTabChange={setActiveGuideTab}
              onAskQuestion={handleSendMessage}
            />
          </div>

          {/* SmartAssist Chat Window (Right 7 columns on desktop) */}
          <div
            className={`lg:col-span-7 ${
              mobileView === 'chat' ? 'block' : 'hidden lg:block'
            }`}
          >
            <ChatPanel
              messages={messages}
              isTyping={isTyping}
              errorMessage={errorMessage}
              onSendMessage={handleSendMessage}
              onClearChat={handleClearChat}
              inputRef={inputRef}
            />
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2D5C1] bg-[#FAF5ED] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-2 text-xs text-[#7A5B47] sm:flex-row sm:items-center sm:justify-between">
          <p>
            SmartAssist – The Cozy Cup Virtual Assistant <span aria-hidden="true">·</span> Fictional
            demo cafe for preview and demonstration.
          </p>
          <p>
            Anna Nagar, Chennai, Tamil Nadu, India <span aria-hidden="true">·</span>{' '}
            hello@thecozycup.demo
          </p>
        </div>
      </footer>
    </div>
  );
}
