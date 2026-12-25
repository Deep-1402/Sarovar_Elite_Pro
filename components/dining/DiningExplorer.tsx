'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Leaf, Plus, Check, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { isWhatsAppAvailable, siteConfig } from '@/lib/site';
import { useWhatsApp } from '@/contexts/WhatsAppContext';
import SignatureStage from './SignatureStage';
import type { DiningConfig, DishItem, PagesConfig } from '@/types';

/**
 * DiningExplorer — Moody Espresso Marble & Terracotta Flame experience
 * rendering ALL 240 pure-vegetarian dishes across 13 categories as a crisp
 * printed fine-dining ledger (ZERO ugly empty photo boxes!).
 */
export default function DiningExplorer({
  dining,
  copy,
}: {
  dining: DiningConfig;
  copy: PagesConfig['dining'];
}) {
  const [query, setQuery] = useState('');
  const [activeCatId, setActiveCatId] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<'all' | 'signature' | 'customizable'>('all');
  const [priceBandId, setPriceBandId] = useState<string>('all');
  const [trayIds, setTrayIds] = useState<string[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);

  const canWhatsApp = isWhatsAppAvailable(dining.whatsappEnabled);
  const { openWhatsApp } = useWhatsApp();

  const totalDishes = useMemo(
    () => dining.categories.reduce((acc, c) => acc + c.items.length, 0),
    [dining.categories],
  );

  const allDishesMap = useMemo(() => {
    const map = new Map<string, DishItem>();
    for (const c of dining.categories) {
      for (const item of c.items) map.set(item.id, item);
    }
    return map;
  }, [dining.categories]);

  const activeBand = copy.priceBands.find((b) => b.id === priceBandId) ?? copy.priceBands[0];
  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return dining.categories
      .filter((c) => activeCatId === 'all' || c.id === activeCatId)
      .map((cat) => {
        const items = cat.items.filter((dish) => {
          if (tagFilter === 'signature' && !dish.featured) return false;
          if (tagFilter === 'customizable' && !dish.isCustomizable) return false;
          if (activeBand && (activeBand.min > 0 || activeBand.max !== null)) {
            if (dish.price === null) return false;
            if (dish.price < activeBand.min) return false;
            if (activeBand.max !== null && dish.price > activeBand.max) return false;
          }
          if (normalizedQuery) {
            const hay = `${dish.name} ${cat.name} ${dish.subcategory ?? ''}`.toLowerCase();
            if (!hay.includes(normalizedQuery)) return false;
          }
          return true;
        });
        return { ...cat, items };
      })
      .filter((c) => c.items.length > 0);
  }, [dining.categories, activeCatId, tagFilter, activeBand, normalizedQuery]);

  const visibleCount = filteredCategories.reduce((acc, c) => acc + c.items.length, 0);

  const toggleTray = (id: string) => {
    setTrayIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCatId('all');
    setTagFilter('all');
    setPriceBandId('all');
  };

  const sendTrayMessage = () => {
    const lines = trayIds
      .map((id) => allDishesMap.get(id))
      .filter((d): d is DishItem => Boolean(d))
      .map((d) => `• ${d.name}${d.price !== null ? ` (${formatPrice(d.price)})` : ''}`);
    const msg = `Hello ${dining.restaurantName} at Sarovar Elite! I would like to enquire about these dishes:\n\n${lines.join('\n')}`;
    openWhatsApp(msg, { title: copy.trayTitle });
  };

  return (
    <div className="bg-[#18120e] text-[#f4efe6]">
      {/* ── Espresso Marble & Terracotta Hero ── */}
      <section className="grain-overlay relative overflow-hidden border-b border-[rgba(197,155,82,0.18)] px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 80% 30%, rgba(181,90,46,0.20) 0%, transparent 65%), radial-gradient(ellipse 45% 45% at 10% 80%, rgba(63,82,36,0.18) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7d963a]/45 bg-[#3f5224]/35 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d5e3a8]">
              <Leaf size={13} aria-hidden="true" />
              {dining.pureVegStatement ?? copy.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-4xl font-light text-[#f4efe6] sm:text-5xl lg:text-6xl">
              {dining.restaurantName}
            </h1>
            {dining.subtitle && (
              <p className="mt-2 font-display text-lg italic text-[#e0be7c]">{dining.subtitle}</p>
            )}
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#c2b7a8] sm:text-base">
              {copy.description}
            </p>

            {/* Quick menu metrics */}
            <div className="mt-8 flex flex-wrap gap-6 border-t border-[rgba(244,239,230,0.12)] pt-6">
              <div>
                <p className="font-display text-3xl font-medium text-[#e0be7c] tabular-nums">
                  {dining.categories.length}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#c2b7a8]">Categories</p>
              </div>
              <div>
                <p className="font-display text-3xl font-medium text-[#f4efe6] tabular-nums">
                  {totalDishes}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#c2b7a8]">Pure-Veg Dishes</p>
              </div>
              {dining.hours && (
                <div className="flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b55a2e]">
                    Service Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#f4efe6]">{dining.hours}</p>
                </div>
              )}
            </div>
          </div>

          {/* 2 Real Dining Photos + Flame Accent */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="relative col-span-7 aspect-[3/4] overflow-hidden rounded-2xl border border-[#c59b52]/25 bg-[#231a14]">
              <Image
                src={dining.heroImages.primary}
                alt={dining.heroImages.primaryAlt}
                fill
                priority
                sizes="(max-width: 1024px) 58vw, 28vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#c59b52]/25 bg-[#231a14]">
                <Image
                  src={dining.heroImages.secondary}
                  alt={dining.heroImages.secondaryAlt}
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover"
                />
              </div>
              {dining.heroImages.flame && (
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#b55a2e]/40 bg-[#231a14]">
                  <Image
                    src={dining.heroImages.flame}
                    alt={dining.heroImages.flameAlt ?? dining.restaurantName}
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Chef's Tasting Deck (Editorial Spotlight + Course Ledger) ── */}
      <SignatureStage items={dining.signatureHighlights} heading={copy.signatureHeading} />

      {/* ── Sticky Filter & Search Bar ── */}
      <div className="sticky top-16 z-30 border-b border-[rgba(244,239,230,0.12)] bg-[#18120e]/95 px-4 py-2.5 backdrop-blur-md sm:px-6 sm:py-4 lg:top-[72px] lg:px-8">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-2 sm:gap-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {/* Search input — 16px (text-base) on mobile prevents iOS Safari auto-zoom! */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#c59b52]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label="Search menu dishes"
                className="min-h-[46px] w-full rounded-full border border-[rgba(197,155,82,0.28)] bg-[#231a14] pr-4 pl-11 text-base text-[#f4efe6] placeholder:text-[#c2b7a8]/65 focus:border-[#c59b52] focus:outline-none sm:text-sm"
              />
            </div>

            {/* Tag toggles */}
            <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-0.5 md:pb-0">
              {(['all', 'signature', 'customizable'] as const).map((tag) => {
                const label =
                  tag === 'all'
                    ? copy.allFilterLabel
                    : tag === 'signature'
                      ? copy.signatureFilterLabel
                      : copy.customizableFilterLabel;
                const active = tagFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setTagFilter(tag)}
                    className={`min-h-[40px] shrink-0 cursor-pointer rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#b55a2e] bg-[#b55a2e] text-[#f4efe6]'
                        : 'border-[rgba(244,239,230,0.16)] bg-transparent text-[#c2b7a8] hover:border-[#c59b52] hover:text-[#f4efe6]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}

              <select
                value={priceBandId}
                onChange={(e) => setPriceBandId(e.target.value)}
                aria-label="Filter by price range"
                className="min-h-[40px] shrink-0 cursor-pointer rounded-full border border-[rgba(244,239,230,0.16)] bg-[#231a14] px-4 text-xs font-semibold text-[#e0be7c] focus:border-[#c59b52] focus:outline-none"
              >
                {copy.priceBands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 13 Category pills */}
          <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setActiveCatId('all')}
              className={`min-h-[38px] shrink-0 cursor-pointer rounded-full px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeCatId === 'all'
                  ? 'bg-[#c59b52] text-[#18120e]'
                  : 'border border-[rgba(244,239,230,0.14)] text-[#c2b7a8] hover:border-[#c59b52] hover:text-[#e0be7c]'
              }`}
            >
              All ({totalDishes})
            </button>
            {dining.categories.map((cat) => {
              const active = activeCatId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCatId(cat.id)}
                  className={`min-h-[38px] shrink-0 cursor-pointer rounded-full px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#c59b52] text-[#18120e]'
                      : 'border border-[rgba(244,239,230,0.14)] text-[#c2b7a8] hover:border-[#c59b52] hover:text-[#e0be7c]'
                  }`}
                >
                  {cat.shortLabel ?? cat.name} ({cat.items.length})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Fine-Dining Printed Menu Ledger ── */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-8 flex items-center justify-between text-xs text-[#c2b7a8]">
            <span>
              Showing <strong className="tabular-nums text-[#e0be7c]">{visibleCount}</strong> of{' '}
              {totalDishes} dishes
            </span>
            {(query || activeCatId !== 'all' || tagFilter !== 'all' || priceBandId !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer font-semibold text-[#e0be7c] underline underline-offset-4"
              >
                {copy.resetFiltersLabel}
              </button>
            )}
          </div>

          {filteredCategories.length === 0 ? (
            <div className="rounded-2xl border border-[rgba(244,239,230,0.12)] bg-[#231a14] px-6 py-20 text-center">
              <p className="text-sm text-[#c2b7a8]">{copy.emptySearchLabel}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 min-h-[44px] cursor-pointer rounded-full bg-[#c59b52] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#18120e]"
              >
                {copy.resetFiltersLabel}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-16">
              {filteredCategories.map((cat) => {
                // Group cleanly by subcategory while preserving exact JSON order
                const groups: { title: string | null; items: DishItem[] }[] = [];
                for (const item of cat.items) {
                  const sub = item.subcategory ?? null;
                  const last = groups[groups.length - 1];
                  if (last && last.title === sub) last.items.push(item);
                  else groups.push({ title: sub, items: [item] });
                }

                return (
                  <article key={cat.id} id={`menu-${cat.id}`} className="scroll-mt-44">
                    <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#c59b52]/28 pb-5 sm:flex-row sm:items-end">
                      <div>
                        <h2 className="font-display text-3xl font-light text-[#f4efe6] sm:text-4xl">
                          {cat.name}
                        </h2>
                        {cat.description && (
                          <p className="mt-2 max-w-2xl text-sm text-[#c2b7a8]">{cat.description}</p>
                        )}
                        {cat.note && (
                          <p className="mt-1.5 text-xs italic text-[#e0be7c]/85">{cat.note}</p>
                        )}
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b55a2e] tabular-nums">
                        {cat.items.length} {cat.items.length === 1 ? 'Dish' : 'Dishes'}
                      </span>
                    </div>

                    <div className="flex flex-col gap-10">
                      {groups.map((grp, gi) => (
                        <div key={`${cat.id}-${grp.title ?? 'main'}-${gi}`}>
                          {grp.title && (
                            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-[#e0be7c]">
                              {grp.title}
                            </h3>
                          )}

                          <ul className="grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
                            {grp.items.map((dish) => {
                              const formattedPrice = formatPrice(dish.price);
                              const inTray = trayIds.includes(dish.id);
                              return (
                                <li
                                  key={dish.id}
                                  className="group flex items-baseline gap-2.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-[#241b15]"
                                >
                                  {/* Veg indicator dot */}
                                  <span
                                    aria-label="Vegetarian"
                                    className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border border-[#7d963a]"
                                  >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#7d963a]" />
                                  </span>

                                  {/* Name + tags */}
                                  <div className="min-w-0 shrink">
                                    <span className="text-sm font-medium text-[#f4efe6] sm:text-[15px]">
                                      {dish.name}
                                    </span>
                                    {dish.quantity && (
                                      <span className="ml-2 text-xs text-[#c2b7a8]/75">
                                        {dish.quantity}
                                      </span>
                                    )}
                                    {dish.featured && (
                                      <span className="ml-2 inline-block rounded bg-[#b55a2e]/25 px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wider text-[#f3b699]">
                                        Signature
                                      </span>
                                    )}
                                    {dish.isCustomizable && (
                                      <span className="ml-1.5 inline-block rounded bg-[#3f5224]/45 px-1.5 py-0.5 align-middle text-[10px] font-medium uppercase tracking-wider text-[#d5e3a8]">
                                        Custom
                                      </span>
                                    )}
                                  </div>

                                  <span className="menu-leader" aria-hidden="true" />

                                  {formattedPrice && (
                                    <span className="shrink-0 font-display text-base font-medium tabular-nums text-[#e0be7c]">
                                      {formattedPrice}
                                    </span>
                                  )}

                                  {/* Shortlist button only active when global WhatsApp switch is enabled */}
                                  {canWhatsApp && (
                                    <button
                                      type="button"
                                      onClick={() => toggleTray(dish.id)}
                                      aria-label={
                                        inTray
                                          ? `Remove ${dish.name} from enquiry list`
                                          : `Add ${dish.name} to enquiry list`
                                      }
                                      className={`ml-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                                        inTray
                                          ? 'border-[#7d963a] bg-[#3f5224] text-[#f4efe6]'
                                          : 'border-[rgba(197,155,82,0.3)] text-[#e0be7c] hover:border-[#c59b52]'
                                      }`}
                                    >
                                      {inTray ? <Check size={14} /> : <Plus size={14} />}
                                    </button>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Optional WhatsApp Mini-Order Enquiry Tray (Hidden when whatsappEnabled: false!) ── */}
      {canWhatsApp && trayIds.length > 0 && (
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-50 sm:bottom-6 sm:left-6">
          {!trayOpen ? (
            <button
              type="button"
              onClick={() => setTrayOpen(true)}
              className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-full border border-[#c59b52]/55 bg-[#29351b] px-5 text-sm font-semibold text-[#f4efe6] shadow-2xl"
            >
              <ShoppingBag size={18} className="text-[#e0be7c]" />
              <span>{copy.trayTitle}</span>
              <span className="rounded-full bg-[#c59b52] px-2 py-0.5 text-xs tabular-nums text-[#18120e]">
                {trayIds.length}
              </span>
            </button>
          ) : (
            <div className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#c59b52]/40 bg-[#1c1511] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-display text-lg text-[#f4efe6]">{copy.trayTitle}</span>
                <button
                  type="button"
                  onClick={() => setTrayOpen(false)}
                  aria-label={siteConfig.ui.closeLabel}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#c2b7a8] hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <ul className="max-h-56 overflow-y-auto px-4 py-3 text-sm">
                {trayIds.map((id) => {
                  const dish = allDishesMap.get(id);
                  if (!dish) return null;
                  return (
                    <li key={id} className="flex items-center justify-between gap-2 py-1.5">
                      <span className="truncate text-[#f4efe6]">{dish.name}</span>
                      <button
                        type="button"
                        onClick={() => toggleTray(id)}
                        aria-label={`Remove ${dish.name}`}
                        className="text-[#c2b7a8] hover:text-[#b55a2e]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="flex gap-2 border-t border-white/10 p-3">
                <button
                  type="button"
                  onClick={() => setTrayIds([])}
                  className="min-h-[44px] cursor-pointer rounded-full border border-white/15 px-4 text-xs text-[#c2b7a8]"
                >
                  {copy.trayClearLabel}
                </button>
                <button
                  type="button"
                  onClick={sendTrayMessage}
                  className="min-h-[44px] flex-1 cursor-pointer rounded-full bg-[#25D366] px-4 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  {copy.traySendLabel}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
