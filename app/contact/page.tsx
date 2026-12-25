import type { Metadata } from 'next';
import ContactView from '@/components/contact/ContactView';
import pagesData from '@/data/pages.json';
import type { PagesConfig } from '@/types';

const copy = (pagesData as PagesConfig).contact;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function ContactPage() {
  return <ContactView copy={copy} />;
}
