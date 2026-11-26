import { useState } from 'react';
import { Coffee, Clock, MapPin, Phone, Mail, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { CAFE_INFO, MENU_ITEMS } from '../data/cafeKnowledge.ts';
import type { GuideTab, MenuCategory } from '../types/chat.ts';

interface CafeShowcasePanelProps {
  activeTab: GuideTab;
  onTabChange: (tab: GuideTab) => void;
  onAskQuestion: (question: string) => void;
}

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  aspectClass: string;
  fallbackTitle: string;
}

function CafeImage({ src, alt, aspectClass, fallbackTitle }: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} flex w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE5D6] to-[#DFCEB6] text-[#5A351E]`}
      >
        <Coffee className="h-7 w-7 mb-2 opacity-75" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClass} w-full object-cover`}
    />
  );
}

type CategoryFilter = 'all' | MenuCategory;

export function CafeShowcasePanel({
  activeTab,
  onTabChange,
  onAskQuestion,
}: CafeShowcasePanelProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const filteredItems =
    categoryFilter === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === categoryFilter);

  return (
    <aside
      aria-label="The Cozy Cup Cafe Guide"
      className="flex flex-col rounded-2xl border border-[#E2D5C1] bg-[#FFFDF9] overflow-hidden"
    >
      {/* Hero Espresso Bar Visual */}
      <div className="relative overflow-hidden">
        <CafeImage
          src="/src/assets/images/cafe_espresso_bar_1795713733271.jpg"
          alt="Warm sunlit interior of The Cozy Cup cafe with oak espresso bar and ceramic pour-over drippers"
          aspectClass="aspect-[16/9]"
          fallbackTitle="The Cozy Cup Interior"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/85 via-[#2C1810]/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FFFDF9]">
          <p className="text-xs font-medium text-[#EFE3D2]/90">
            Fictional Demo Cafe <span aria-hidden="true">·</span> Anna Nagar, Chennai
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-balance">
            Welcome to The Cozy Cup
          </h1>
          <p className="mt-1.5 text-sm text-[#F5ECE0]/90 max-w-md leading-snug">
            Coffee, cold drinks, teas, snacks, and desserts in Anna Nagar, Chennai.
          </p>
        </div>
      </div>

      {/* Section Navigation Tabs */}
      <div className="border-b border-[#E2D5C1] bg-[#FAF5ED] px-4 py-3 sm:px-5">
        <div
          role="tablist"
          aria-label="Cafe information sections"
          className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#EDE2D2] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'menu'}
            onClick={() => onTabChange('menu')}
            className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] ${
              activeTab === 'menu'
                ? 'bg-[#FFFDF9] text-[#2C1810] shadow-xs'
                : 'text-[#6B4A35] hover:text-[#2C1810]'
            }`}
          >
            Menu & Prices
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'visit'}
            onClick={() => onTabChange('visit')}
            className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] ${
              activeTab === 'visit'
                ? 'bg-[#FFFDF9] text-[#2C1810] shadow-xs'
                : 'text-[#6B4A35] hover:text-[#2C1810]'
            }`}
          >
            Hours & Location
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'order'}
            onClick={() => onTabChange('order')}
            className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] ${
              activeTab === 'order'
                ? 'bg-[#FFFDF9] text-[#2C1810] shadow-xs'
                : 'text-[#6B4A35] hover:text-[#2C1810]'
            }`}
          >
            Order & Contact
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-5 sm:p-6">
        {activeTab === 'menu' && (
          <div className="space-y-5">
            {/* Editorial Featured Visual Pair */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onAskQuestion('Tell me about Cappuccino and Filter Coffee')}
                className="group text-left overflow-hidden rounded-xl border border-[#E2D5C1] bg-[#FAF5ED] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E]"
              >
                <div className="overflow-hidden">
                  <CafeImage
                    src="/src/assets/images/cafe_signature_latte_1795713733723.jpg"
                    alt="Warm coffee served in a speckled stoneware ceramic mug"
                    aspectClass="aspect-[4/3]"
                    fallbackTitle="Cappuccino"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[11px] font-medium text-[#734A31]">Popular Coffee</p>
                  <div className="mt-0.5 flex items-baseline justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-[#2C1810] truncate">
                      Cappuccino
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#5A351E] shrink-0">
                      ₹150
                    </span>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onAskQuestion('What desserts and cold drinks do you offer?')}
                className="group text-left overflow-hidden rounded-xl border border-[#E2D5C1] bg-[#FAF5ED] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E]"
              >
                <div className="overflow-hidden">
                  <CafeImage
                    src="/src/assets/images/cafe_bakery_matcha_1795713734096.jpg"
                    alt="Freshly baked treats and chilled beverage on a cafe table"
                    aspectClass="aspect-[4/3]"
                    fallbackTitle="Desserts & Cold Drinks"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[11px] font-medium text-[#734A31]">Popular Picks</p>
                  <div className="mt-0.5 flex items-baseline justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-[#2C1810] truncate">
                      Desserts & Cold Drinks
                    </span>
                    <span className="text-xs font-semibold tabular-nums text-[#5A351E] shrink-0">
                      from ₹80
                    </span>
                  </div>
                </div>
              </button>
            </div>

            {/* Menu Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'coffee', label: 'Coffee' },
                  { id: 'cold_drinks', label: 'Cold Drinks' },
                  { id: 'tea', label: 'Tea' },
                  { id: 'snacks', label: 'Snacks' },
                  { id: 'desserts', label: 'Desserts' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] ${
                    categoryFilter === cat.id
                      ? 'bg-[#422618] text-[#FFFDF9]'
                      : 'bg-[#F4EDE2] text-[#6B4A35] hover:bg-[#EAE0D0] hover:text-[#2C1810]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Menu List */}
            <div className="max-h-[340px] overflow-y-auto pr-1 chat-scroll divide-y divide-[#EAE0D0]">
              {filteredItems.map((item) => (
                <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="text-sm font-semibold text-[#2C1810]">{item.name}</h3>
                        {item.popular && (
                          <span className="text-xs font-medium text-[#8B4D24]">
                            <span aria-hidden="true">· </span>Popular
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-[#7A5B47]">{item.categoryLabel}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-semibold tabular-nums text-[#2C1810]">
                        ₹{item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAskQuestion(`Tell me about ${item.name}`)}
                        aria-label={`Ask SmartAssist about ${item.name}`}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5A351E] hover:text-[#2C1810] hover:underline underline-offset-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A351E] rounded-sm"
                      >
                        Ask <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'visit' && (
          <div className="space-y-5">
            <section className="space-y-2.5">
              <div className="flex items-center gap-2 text-[#2C1810]">
                <Clock className="h-4 w-4 text-[#734A31]" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold">Opening Hours</h2>
              </div>
              <div className="rounded-xl border border-[#E2D5C1] bg-[#FAF5ED] px-4 py-3">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-[#2C1810]">{CAFE_INFO.hours.days}</span>
                  <span className="tabular-nums text-[#5A351E]">{CAFE_INFO.hours.time}</span>
                </div>
              </div>
            </section>

            <div className="border-t border-[#EAE0D0]" />

            <section className="space-y-2.5">
              <div className="flex items-center gap-2 text-[#2C1810]">
                <MapPin className="h-4 w-4 text-[#734A31]" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold">Location</h2>
              </div>
              <div className="space-y-1.5 text-sm text-[#422618]">
                <p className="font-medium">{CAFE_INFO.location.full}</p>
                <p className="text-xs text-[#7A5B47]">{CAFE_INFO.demoDisclaimer}</p>
              </div>
              <button
                type="button"
                onClick={() => onAskQuestion('Where is your cafe located?')}
                className="mt-1 inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#F4EDE2] px-3.5 py-2 text-xs font-medium text-[#422618] hover:bg-[#EAE0D0] transition-colors cursor-pointer"
              >
                Ask SmartAssist about location
              </button>
            </section>
          </div>
        )}

        {activeTab === 'order' && (
          <div className="space-y-5">
            <section className="space-y-2.5">
              <div className="flex items-center gap-2 text-[#2C1810]">
                <ShoppingBag className="h-4 w-4 text-[#734A31]" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold">Ordering Information</h2>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#422618] leading-relaxed">
                <p>{CAFE_INFO.ordering.summary}</p>
                <p className="rounded-xl bg-[#FAF5ED] border border-[#E2D5C1] p-3 text-xs text-[#6B4A35]">
                  {CAFE_INFO.ordering.demoNote}
                </p>
              </div>
            </section>

            <div className="border-t border-[#EAE0D0]" />

            <section className="space-y-2.5">
              <h2 className="font-display text-base font-semibold text-[#2C1810]">
                Contact Information
              </h2>
              <div className="space-y-2 text-sm text-[#422618]">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#734A31] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{CAFE_INFO.contact.phone}</span>
                  <span className="text-xs text-[#7A5B47]">(fictional demo number)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#734A31] shrink-0" aria-hidden="true" />
                  <span>{CAFE_INFO.contact.email}</span>
                  <span className="text-xs text-[#7A5B47]">(fictional demo email)</span>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </aside>
  );
}
