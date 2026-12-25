import type { Metadata } from 'next';
import HomeClient from '@/components/home/HomeClient';
import type { PanelItem } from '@/components/home/GalleryPanels';
import pagesData from '@/data/pages.json';
import roomsData from '@/data/rooms.json';
import hallsData from '@/data/halls.json';
import galleryData from '@/data/gallery.json';
import testimonialsData from '@/data/testimonials.json';
import type { GalleryCategory, HallOption, PagesConfig, RoomOption, Testimonial } from '@/types';

const pages = pagesData as PagesConfig;
const rooms = roomsData as RoomOption[];
const halls = hallsData as HallOption[];
const galleryCategories = galleryData as GalleryCategory[];
const testimonials = testimonialsData as Testimonial[];

export const metadata: Metadata = {
  title: pages.home.meta.title,
  description: pages.home.meta.description,
};

export default function HomePage() {
  const flatItems = new Map<string, PanelItem>();
  for (const cat of galleryCategories) {
    for (const item of cat.items) {
      flatItems.set(item.id, { ...item, categoryLabel: cat.label });
    }
  }

  const panels = pages.home.sections.gallery.panelIds
    .map((id) => flatItems.get(id))
    .filter((p): p is PanelItem => Boolean(p));

  return (
    <HomeClient
      home={pages.home}
      rooms={rooms}
      halls={halls}
      panels={panels}
      testimonials={testimonials}
    />
  );
}
