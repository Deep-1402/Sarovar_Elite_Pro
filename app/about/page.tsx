import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, Leaf, Shield, Sparkles } from 'lucide-react';
import NearbyLocations from '@/components/shared/NearbyLocations';
import pagesData from '@/data/pages.json';
import type { PagesConfig } from '@/types';

const copy = (pagesData as PagesConfig).about;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

const PILLAR_ICONS = {
  leaf: Leaf,
  heart: Heart,
  sparkles: Sparkles,
  shield: Shield,
};

export default function AboutPage() {
  return (
    <div className="bg-[#f5efe4] text-[#1b1511]">
      {/* Heritage Editorial Header */}
      <section className="border-b border-[rgba(27,21,17,0.1)] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#97702e]">
            {copy.eyebrow}
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-light sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5d5146] sm:text-base">
            {copy.lead}
          </p>
        </div>
      </section>

      {/* Story + Layered Photo Spread */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#3f5224]">
              {copy.storyEyebrow}
            </p>
            <h2 className="font-display text-3xl font-light sm:text-4xl lg:text-5xl">
              {copy.storyHeading}
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
              {copy.storyParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative ml-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden rounded-[1.5rem] bg-[#18120e] shadow-xl">
              <Image
                src={copy.storyImage}
                alt={copy.storyImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-14 aspect-[4/3] w-[62%] max-w-[290px] overflow-hidden rounded-2xl border-4 border-[#f5efe4] bg-[#18120e] shadow-2xl lg:absolute lg:bottom-8 lg:left-0 lg:mt-0">
              <Image
                src={copy.storyInsetImage}
                alt={copy.storyInsetImageAlt}
                fill
                sizes="290px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-y border-[rgba(27,21,17,0.1)] bg-[#ede6d9] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#97702e]">
            {copy.pillarsEyebrow}
          </p>
          <h2 className="mb-12 font-display text-3xl font-light sm:text-4xl lg:text-5xl">
            {copy.pillarsHeading}
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3f5224] text-[#e0be7c]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-normal text-[#1b1511]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5d5146]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#18120e] px-4 py-16 text-[#f4efe6] sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#e0be7c]">
            {copy.timelineEyebrow}
          </p>
          <h2 className="mb-12 font-display text-3xl font-light sm:text-4xl lg:text-5xl">
            {copy.timelineHeading}
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {copy.timeline.map((step) => (
              <div
                key={step.year}
                className="border-t border-[#c59b52]/40 pt-6"
              >
                <p className="font-display text-4xl font-light italic text-[#c59b52]">
                  {step.year}
                </p>
                <h3 className="mt-3 font-display text-2xl font-normal text-[#f4efe6]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#c2b7a8]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Spaces */}
      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[3/4] max-w-[460px] overflow-hidden rounded-[1.5rem] bg-[#18120e] lg:col-span-5">
            <Image
              src={copy.spacesImage}
              alt={copy.spacesImageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#3f5224]">
              {copy.spacesEyebrow}
            </p>
            <h2 className="font-display text-3xl font-light sm:text-4xl lg:text-5xl">
              {copy.spacesHeading}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5d5146] sm:text-base">
              {copy.spacesDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={copy.ctaPrimaryHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#3f5224] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6f1e8]"
              >
                {copy.ctaPrimaryLabel}
                <ArrowRight size={15} />
              </Link>
              <Link
                href={copy.ctaSecondaryHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#3f5224]/45 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5224]"
              >
                {copy.ctaSecondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <NearbyLocations showIndex={false} />
    </div>
  );
}
