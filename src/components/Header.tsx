import type { GuideTab } from '../types/chat.ts';

interface HeaderProps {
  onNavigateSection: (tab: GuideTab, targetView: 'chat' | 'guide') => void;
  onFocusChat: () => void;
}

export function Header({ onNavigateSection, onFocusChat }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2D5C1] bg-[#FAF5ED]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onFocusChat();
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#2C1810] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] rounded-sm"
        >
          The Cozy Cup
        </a>

        {/* Zone 2: Single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B4A35]"
        >
          <button
            type="button"
            onClick={onFocusChat}
            className="hover:text-[#2C1810] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] rounded-sm"
          >
            Assistant
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('menu', 'guide')}
            className="hover:text-[#2C1810] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] rounded-sm"
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('visit', 'guide')}
            className="hover:text-[#2C1810] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] rounded-sm"
          >
            Hours & Location
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('order', 'guide')}
            className="hover:text-[#2C1810] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] rounded-sm"
          >
            Ordering
          </button>
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSection('menu', 'guide')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#422618] px-4 py-2 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#2C1810] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5ED]"
          >
            Explore Menu
          </button>
        </div>
      </div>
    </header>
  );
}
