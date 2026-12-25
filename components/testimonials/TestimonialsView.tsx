'use client';

import { useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { formatReviewDate, getInitials } from '@/lib/utils';
import { siteConfig } from '@/lib/site';
import type { PagesConfig, Testimonial } from '@/types';

type SortMode = 'highest' | 'newest';

export default function TestimonialsView({
  testimonials,
  copy,
}: {
  testimonials: Testimonial[];
  copy: PagesConfig['testimonials'];
}) {
  const [sort, setSort] = useState<SortMode>('highest');
  const hasSamples = testimonials.some((t) => t.isSample);

  const sorted = [...testimonials].sort((a, b) => {
    if (sort === 'highest') {
      return (
        (b.rating ?? 0) - (a.rating ?? 0) ||
        new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime()
      );
    }
    return new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime();
  });

  return (
    <div className="bg-[#ede6d9] text-[#1b1511]">
      <section className="border-b border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#97702e]">
            {copy.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-light sm:text-5xl lg:text-6xl">{copy.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5d5146] sm:text-base">
            {copy.description}
          </p>

          {/* Null-safe Google badge — NEVER renders dead href="#" */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {siteConfig.googleRating !== null &&
              (siteConfig.googleProfileUrl ? (
                <a
                  href={siteConfig.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#c59b52]/55 bg-[#ede6d9] px-5 text-sm font-semibold"
                >
                  <Star size={15} fill="#c59b52" stroke="#c59b52" />
                  <span>{siteConfig.googleRating} on Google</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#c59b52]/45 bg-[#ede6d9] px-5 text-sm font-semibold">
                  <Star size={15} fill="#c59b52" stroke="#c59b52" />
                  <span>{siteConfig.googleRating} Rating</span>
                </span>
              ))}

            {siteConfig.googleReviewUrl && (
              <a
                href={siteConfig.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3f5224] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6f1e8]"
              >
                {copy.leaveReviewLabel}
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {hasSamples && (
          <div className="mb-8 rounded-xl border border-[#c59b52]/40 bg-[#f6f1e8] px-5 py-3.5 text-xs leading-relaxed text-[#5d5146]">
            <strong className="font-semibold text-[#97702e]">Preview Note:</strong>{' '}
            {copy.sampleBanner}
          </div>
        )}

        <div className="mb-8 flex flex-wrap items-center gap-3">
          {(['highest', 'newest'] as const).map((key) => {
            const active = sort === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSort(key)}
                className={`min-h-[42px] cursor-pointer rounded-full px-5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'bg-[#3f5224] text-[#f6f1e8]'
                    : 'border border-[rgba(27,21,17,0.16)] bg-[#f6f1e8] text-[#5d5146] hover:border-[#3f5224]'
                }`}
              >
                {key === 'highest' ? copy.sortHighestLabel : copy.sortNewestLabel}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((t) => {
            const dateStr = formatReviewDate(t.date);
            return (
              <article
                key={t.id}
                className="flex flex-col rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  {t.rating !== null ? (
                    <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < (t.rating ?? 0) ? '#c59b52' : 'none'}
                          stroke="#c59b52"
                        />
                      ))}
                    </div>
                  ) : (
                    <span />
                  )}
                  {t.stayType && (
                    <span className="rounded-full bg-[#e8dfd0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3f5224]">
                      {t.stayType}
                    </span>
                  )}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#1b1511]/88">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[rgba(27,21,17,0.08)] pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16263b] text-xs font-semibold text-[#f6f1e8]">
                    {getInitials(t.authorName)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#1b1511]">{t.authorName}</p>
                    <p className="truncate text-xs text-[#5d5146]">
                      {[t.authorRole, dateStr].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 text-center text-xs text-[#5d5146]">{copy.attribution}</p>
      </section>
    </div>
  );
}
