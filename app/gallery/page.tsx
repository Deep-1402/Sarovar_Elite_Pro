import type { Metadata } from 'next';
import GalleryShowcase from '@/components/gallery/GalleryShowcase';
import pagesData from '@/data/pages.json';
import galleryData from '@/data/gallery.json';
import type { GalleryCategory, PagesConfig } from '@/types';

const copy = (pagesData as PagesConfig).gallery;
const categories = galleryData as GalleryCategory[];

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function GalleryPage() {
  return <GalleryShowcase categories={categories} copy={copy} />;
}
