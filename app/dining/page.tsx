import type { Metadata } from 'next';
import DiningExplorer from '@/components/dining/DiningExplorer';
import pagesData from '@/data/pages.json';
import diningData from '@/data/dining.json';
import type { DiningConfig, PagesConfig } from '@/types';

const copy = (pagesData as PagesConfig).dining;
const dining = diningData as DiningConfig;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function DiningPage() {
  return <DiningExplorer dining={dining} copy={copy} />;
}
