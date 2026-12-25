export default function SectionEyebrow({
  index,
  label,
  tone = 'light',
  center = false,
  className = '',
}: {
  index?: string;
  label: string;
  tone?: 'light' | 'dark';
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${
        center ? 'justify-center' : ''
      } ${className}`}
    >
      {index && (
        <span className={`tabular-nums ${tone === 'dark' ? 'text-[#e0be7c]' : 'text-[#97702e]'}`}>
          {index}
        </span>
      )}
      {index && (
        <span
          aria-hidden="true"
          className={`h-px w-8 ${tone === 'dark' ? 'bg-[#c59b52]/55' : 'bg-[#3f5224]/35'}`}
        />
      )}
      <span className={tone === 'dark' ? 'text-[#c2b7a8]' : 'text-[#5d5146]'}>{label}</span>
    </div>
  );
}
