import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import siteConfig from '@/data/site.json';

export default function NotFound() {
  return (
    <section className="flex min-h-[70dvh] flex-col items-center justify-center bg-[#f6f1e8] px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#97702e]">404</p>
      <h1 className="mt-4 font-display text-4xl font-light text-[#1b1511] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#5d5146]">
        The page you are looking for has moved or does not exist on {siteConfig.name}.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#3f5224] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6f1e8]"
      >
        <ArrowLeft size={15} />
        Return Home
      </Link>
    </section>
  );
}
