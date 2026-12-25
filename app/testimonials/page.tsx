import type { Metadata } from 'next';
import TestimonialsView from '@/components/testimonials/TestimonialsView';
import pagesData from '@/data/pages.json';
import testimonialsData from '@/data/testimonials.json';
import type { PagesConfig, Testimonial } from '@/types';

const copy = (pagesData as PagesConfig).testimonials;
const testimonials = testimonialsData as Testimonial[];

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function TestimonialsPage() {
  return <TestimonialsView testimonials={testimonials} copy={copy} />;
}
