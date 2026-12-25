import siteConfigData from '@/data/site.json';
import type { PhoneContact, SiteConfig, SocialLink } from '@/types';

export const siteConfig = siteConfigData as SiteConfig;

export interface CallablePhone {
  id: string;
  label: string | null;
  display: string;
  telHref: string;
  isPrimary: boolean;
}

export interface WhatsAppPhone {
  id: string;
  label: string | null;
  display: string;
  whatsappDigits: string;
  isPrimary: boolean;
}

function formatWhatsAppDigits(digits: string): string {
  const clean = digits.replace(/\D/g, '');
  if (clean.length === 12 && clean.startsWith('91')) {
    return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
  }
  return clean ? `+${clean}` : '';
}

export function getSortedPhones(): PhoneContact[] {
  const list = Array.isArray(siteConfig.phones) ? siteConfig.phones : [];
  return [...list].sort((a, b) => Number(Boolean(b.isPrimary)) - Number(Boolean(a.isPrimary)));
}

export function getCallablePhones(): CallablePhone[] {
  const result: CallablePhone[] = [];
  for (const entry of getSortedPhones()) {
    const rawDisplay = typeof entry.display === 'string' ? entry.display.trim() : '';
    if (entry.tel === null || entry.tel === '') continue;
    const rawTel =
      typeof entry.tel === 'string'
        ? entry.tel.replace(/[^\d+]/g, '')
        : rawDisplay.replace(/[^\d+]/g, '');
    if (!rawTel || !rawDisplay) continue;
    const label = typeof entry.label === 'string' && entry.label.trim() ? entry.label.trim() : null;
    result.push({
      id: entry.id,
      label,
      display: rawDisplay,
      telHref: `tel:${rawTel}`,
      isPrimary: Boolean(entry.isPrimary),
    });
  }
  return result;
}

export function getPrimaryCallablePhone(): CallablePhone | null {
  return getCallablePhones()[0] ?? null;
}

export function getWhatsAppPhones(): WhatsAppPhone[] {
  const result: WhatsAppPhone[] = [];
  for (const entry of getSortedPhones()) {
    const rawDigits =
      typeof entry.whatsappNumber === 'string' ? entry.whatsappNumber.replace(/\D/g, '') : '';
    if (!rawDigits) continue;
    const rawDisplay = typeof entry.display === 'string' ? entry.display.trim() : '';
    const display = rawDisplay || formatWhatsAppDigits(rawDigits);
    const label = typeof entry.label === 'string' && entry.label.trim() ? entry.label.trim() : null;
    result.push({
      id: entry.id,
      label,
      display,
      whatsappDigits: rawDigits,
      isPrimary: Boolean(entry.isPrimary),
    });
  }
  return result;
}

export function getPrimaryWhatsAppPhone(): WhatsAppPhone | null {
  return getWhatsAppPhones()[0] ?? null;
}

/** Master WhatsApp availability check — respects global switch, optional entity override, and active numbers. */
export function isWhatsAppAvailable(entityEnabled?: boolean): boolean {
  if (!siteConfig.whatsappEnabled) return false;
  if (entityEnabled === false) return false;
  return getWhatsAppPhones().length > 0;
}

export function buildWhatsAppLink(
  message?: string | null,
  whatsappNumber?: string | null,
): string {
  if (!siteConfig.whatsappEnabled) return '';
  const rawDigits =
    typeof whatsappNumber === 'string'
      ? whatsappNumber.replace(/\D/g, '')
      : (getPrimaryWhatsAppPhone()?.whatsappDigits ?? '');
  if (!rawDigits) return '';
  const base = `https://wa.me/${rawDigits}`;
  const text = (message ?? siteConfig.whatsappDefaultMessage ?? '').trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function getActiveSocials(): (SocialLink & { url: string })[] {
  const list = Array.isArray(siteConfig.socials) ? siteConfig.socials : [];
  return list.filter(
    (s): s is SocialLink & { url: string } => typeof s.url === 'string' && s.url.trim().length > 0,
  );
}

export function hasValidCoordinates(): boolean {
  const { lat, lng } = siteConfig.mapCoordinates ?? {};
  return typeof lat === 'number' && Number.isFinite(lat) && typeof lng === 'number' && Number.isFinite(lng);
}
