'use client';

import { getCallablePhones } from '@/lib/site';

export default function PhoneNumbersList({
  tone = 'light',
  showLabels = true,
  className = '',
}: {
  tone?: 'light' | 'dark';
  showLabels?: boolean;
  className?: string;
}) {
  const phones = getCallablePhones();
  if (phones.length === 0) return null;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {phones.map((phone) => (
        <a
          key={phone.id}
          href={phone.telHref}
          className={`inline-flex min-h-[38px] flex-wrap items-center gap-x-2 text-sm tabular-nums transition-colors ${
            tone === 'dark'
              ? 'text-[#f4efe6] hover:text-[#e0be7c]'
              : 'text-[#1b1511] hover:text-[#3f5224]'
          }`}
        >
          {showLabels && phone.label && (
            <span className={tone === 'dark' ? 'text-xs text-[#c2b7a8]' : 'text-xs text-[#5d5146]'}>
              {phone.label}:
            </span>
          )}
          <span className="font-semibold">{phone.display}</span>
        </a>
      ))}
    </div>
  );
}
