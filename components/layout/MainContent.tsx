'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { normalizePath } from '@/lib/utils';

export default function MainContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = normalizePath(pathname) === '/';
  return (
    <main id="main-content" className={`flex-1 ${isHome ? 'pt-0' : 'pt-16 lg:pt-[72px]'}`}>
      {children}
    </main>
  );
}
