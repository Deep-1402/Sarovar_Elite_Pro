'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import SocialIcons from '@/components/shared/SocialIcons';
import { getCallablePhones, getPrimaryCallablePhone, isWhatsAppAvailable, siteConfig } from '@/lib/site';
import { useWhatsApp } from '@/contexts/WhatsAppContext';
import type { PagesConfig } from '@/types';

const MapEmbed = dynamic(() => import('@/components/contact/MapEmbed'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[320px] items-center justify-center rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#1c1511] text-sm text-[#c2b7a8] sm:h-[400px]">
      Loading map…
    </div>
  ),
});

export default function ContactView({ copy }: { copy: PagesConfig['contact'] }) {
  const { openWhatsApp } = useWhatsApp();
  const canWhatsApp = isWhatsAppAvailable();
  const phones = getCallablePhones();
  const primaryPhone = getPrimaryCallablePhone();

  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    interest: copy.interests[0] ?? 'Room Stay',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!values.name.trim()) errs.name = copy.errors.nameRequired;
    if (values.email.trim() && !/\S+@\S+\.\S+/.test(values.email.trim())) {
      errs.email = copy.errors.emailInvalid;
    }
    if (!values.message.trim()) errs.message = copy.errors.messageRequired;
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});

    if (canWhatsApp) {
      const msg = [
        `Hello ${siteConfig.name}!`,
        `Name: ${values.name.trim()}`,
        `Enquiry: ${values.interest}`,
        values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
        values.email.trim() ? `Email: ${values.email.trim()}` : null,
        '',
        values.message.trim(),
      ]
        .filter((x) => x !== null)
        .join('\n');

      openWhatsApp(msg, {
        title: siteConfig.ui.whatsappPickerTitle,
        onSelect: () => setSubmitted(true),
      });
    } else {
      setSubmitted(true);
    }
  };

  const inputClass =
    'min-h-[48px] w-full rounded-xl border border-[rgba(27,21,17,0.16)] bg-[#f6f1e8] px-4 py-3 text-base text-[#1b1511] placeholder:text-[#5d5146]/65 focus:border-[#3f5224] focus:outline-none sm:text-sm';

  return (
    <div className="bg-[#f6f1e8] text-[#1b1511]">
      <section className="border-b border-[rgba(27,21,17,0.1)] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#3f5224]">
            {copy.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-light sm:text-5xl lg:text-6xl">{copy.title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5d5146] sm:text-base">
            {copy.description}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left — Info + Form */}
        <div className="flex flex-col gap-8 lg:col-span-6">
          <div className="grid grid-cols-1 gap-5 rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#ede6d9] p-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#3f5224]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#97702e]">
                    {copy.addressLabel}
                  </p>
                  <address className="mt-1 text-sm not-italic leading-relaxed text-[#1b1511]">
                    {siteConfig.address}
                  </address>
                </div>
              </div>
            </div>

            {phones.length > 0 && (
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1 shrink-0 text-[#3f5224]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#97702e]">
                    {copy.phoneLabel}
                  </p>
                  <PhoneNumbersList tone="light" showLabels={false} className="mt-0.5" />
                </div>
              </div>
            )}

            {(siteConfig.receptionHours || (siteConfig.checkIn && siteConfig.checkOut)) && (
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-1 shrink-0 text-[#3f5224]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#97702e]">
                    {copy.hoursLabel}
                  </p>
                  {siteConfig.receptionHours && (
                    <p className="mt-1 text-sm text-[#1b1511]">{siteConfig.receptionHours}</p>
                  )}
                  {siteConfig.checkIn && siteConfig.checkOut && (
                    <p className="mt-1 text-xs text-[#5d5146]">
                      In {siteConfig.checkIn} · Out {siteConfig.checkOut}
                    </p>
                  )}
                </div>
              </div>
            )}

            {siteConfig.email && (
              <div className="flex items-start gap-3 sm:col-span-2">
                <Mail size={18} className="mt-0.5 shrink-0 text-[#3f5224]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#97702e]">
                    {copy.emailLabel}
                  </p>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium text-[#1b1511] underline">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            )}

            <div className="sm:col-span-2">
              <SocialIcons tone="light" />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#ede6d9] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-normal text-[#1b1511] sm:text-3xl">
              {copy.formHeading}
            </h2>
            <p className="mt-2 text-sm text-[#5d5146]">
              {canWhatsApp ? copy.formDescriptionWhatsapp : copy.formDescriptionPhone}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#3f5224]/30 bg-[#f6f1e8] p-6">
                <p className="font-display text-2xl text-[#3f5224]">
                  {canWhatsApp ? copy.submittedHeadingWhatsapp : copy.submittedHeadingPhone}
                </p>
                <p className="mt-2 text-sm text-[#5d5146]">
                  {canWhatsApp ? copy.submittedBodyWhatsapp : copy.submittedBodyPhone}
                </p>
                {!canWhatsApp && primaryPhone && (
                  <a
                    href={primaryPhone.telHref}
                    className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#3f5224] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6f1e8]"
                  >
                    <Phone size={15} />
                    <span>{primaryPhone.display}</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setValues({
                      name: '',
                      email: '',
                      phone: '',
                      interest: copy.interests[0] ?? 'Room Stay',
                      message: '',
                    });
                  }}
                  className="mt-4 block cursor-pointer text-xs font-semibold uppercase tracking-[0.14em] text-[#97702e] underline"
                >
                  {copy.sendAnotherLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5d5146]">
                    {copy.nameLabel} *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    placeholder={copy.namePlaceholder}
                    className={inputClass}
                  />
                  {errors.name && <p role="alert" className="mt-1 text-xs text-[#732330]">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5d5146]">
                      {copy.phoneFieldLabel}
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                      placeholder={copy.phonePlaceholder}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5d5146]">
                      {copy.emailFieldLabel}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                      placeholder={copy.emailPlaceholder}
                      className={inputClass}
                    />
                    {errors.email && <p role="alert" className="mt-1 text-xs text-[#732330]">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-interest" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5d5146]">
                    {copy.interestLabel}
                  </label>
                  <select
                    id="c-interest"
                    value={values.interest}
                    onChange={(e) => setValues((v) => ({ ...v, interest: e.target.value }))}
                    className={inputClass}
                  >
                    {copy.interests.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5d5146]">
                    {copy.messageLabel} *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder={copy.messagePlaceholder}
                    className={`${inputClass} resize-none`}
                  />
                  {errors.message && <p role="alert" className="mt-1 text-xs text-[#732330]">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3f5224] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6f1e8] transition-colors hover:bg-[#31411c]"
                >
                  {canWhatsApp ? <MessageCircle size={16} /> : <Phone size={16} />}
                  <span>{canWhatsApp ? copy.submitWhatsappLabel : copy.submitCallLabel}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right — Espresso Map Panel */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <h2 className="font-display text-2xl font-normal text-[#1b1511] sm:text-3xl">
            {copy.mapHeading}
          </h2>
          <MapEmbed />
          {!siteConfig.mapCoordinates.coordinatesVerified && (
            <p className="text-xs italic text-[#5d5146]">{copy.mapApproxNote}</p>
          )}
          {siteConfig.googleMapsUrl && (
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-fit items-center gap-2 rounded-full border border-[#3f5224]/40 px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5224] transition-colors hover:bg-[#3f5224] hover:text-[#f6f1e8]"
            >
              <span>{siteConfig.ui.directionsLabel}</span>
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
