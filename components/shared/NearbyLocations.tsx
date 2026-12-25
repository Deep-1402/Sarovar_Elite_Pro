'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Bus,
  Compass,
  GraduationCap,
  Landmark,
  Plane,
  Train,
  Umbrella,
  Wheat,
  type LucideIcon,
} from 'lucide-react';
import { siteConfig } from '@/lib/site';
import SectionEyebrow from '@/components/shared/SectionEyebrow';
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants } from '@/lib/motion';

const ICON_MAP: Record<string, LucideIcon> = {
  train: Train,
  graduationCap: GraduationCap,
  wheat: Wheat,
  umbrella: Umbrella,
  plane: Plane,
  bus: Bus,
  building: Building2,
  landmark: Landmark,
  compass: Compass,
};

export default function NearbyLocations({ showIndex = true }: { showIndex?: boolean }) {
  const shouldReduce = useReducedMotion();
  const { nearbyLocations } = siteConfig;
  if (!nearbyLocations?.locations?.length) return null;

  return (
    <section className="bg-[#ede6d9] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-12 max-w-2xl"
          variants={shouldReduce ? undefined : fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {showIndex && (
            <SectionEyebrow
              index={nearbyLocations.sectionLabel.index}
              label={nearbyLocations.sectionLabel.label}
              className="mb-4"
            />
          )}
          <h2 className="font-display text-3xl font-normal text-[#1b1511] sm:text-4xl lg:text-5xl">
            {nearbyLocations.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
            {nearbyLocations.description}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          variants={shouldReduce ? undefined : staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {nearbyLocations.locations.map((loc) => {
            const Icon = ICON_MAP[loc.icon] ?? Compass;
            return (
              <motion.div
                key={loc.label}
                variants={shouldReduce ? undefined : staggerItemVariants}
                className={`hover-lift flex flex-col justify-between rounded-2xl border p-5 ${
                  loc.highlight
                    ? 'border-[#3f5224]/35 bg-[#3f5224] text-[#f6f1e8]'
                    : 'border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] text-[#1b1511]'
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    loc.highlight ? 'bg-[#f6f1e8]/12 text-[#e0be7c]' : 'bg-[#e8dfd0] text-[#3f5224]'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <p
                    className={`font-display text-2xl font-medium italic leading-none sm:text-[26px] ${
                      loc.highlight ? 'text-[#e0be7c]' : 'text-[#1b1511]'
                    }`}
                  >
                    {loc.value}
                  </p>
                  <p
                    className={`mt-2 text-xs font-medium leading-snug ${
                      loc.highlight ? 'text-[#f4efe6]/85' : 'text-[#5d5146]'
                    }`}
                  >
                    {loc.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
