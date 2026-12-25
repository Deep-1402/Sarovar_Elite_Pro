/** Format a number as INR (e.g. 2499 -> "₹2,499"). Returns null when missing/non-numeric. */
export function formatPrice(amount?: number | null): string | null {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Format an integer count with Indian grouping, or null if invalid. */
export function formatNumber(val?: number | null): string | null {
  if (typeof val !== 'number' || !Number.isFinite(val)) return null;
  return new Intl.NumberFormat('en-IN').format(val);
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

export function formatReviewDate(iso?: string | null): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-IN', { year: 'numeric', month: 'long' });
}

export function normalizePath(path?: string | null): string {
  if (!path) return '/';
  return path.replace(/\/+$/, '') || '/';
}
