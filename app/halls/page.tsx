import type { Metadata } from 'next';
import HallsView from '@/components/halls/HallsView';
import pagesData from '@/data/pages.json';
import hallsData from '@/data/halls.json';
import type { HallOption, PagesConfig } from '@/types';

const copy = (pagesData as PagesConfig).halls;
const halls = hallsData as HallOption[];

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function HallsPage() {
  return <HallsView halls={halls} copy={copy} />;
}
