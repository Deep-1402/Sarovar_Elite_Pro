export interface PageMeta {
  title: string;
  description: string;
}

export interface HeroContent {
  eyebrow: string;
  words: string[];
  accentWord: string;
  subtitle: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  scrollHint: string;
  stats: { value: string; label: string }[];
}

export interface HomeSectionCopy {
  heritage: {
    index: string;
    label: string;
    heading: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    insetImage: string;
    insetImageAlt: string;
    linkText: string;
    linkHref: string;
  };
  rooms: {
    index: string;
    label: string;
    heading: string;
    description: string;
    linkText: string;
    linkHref: string;
  };
  dining: {
    index: string;
    label: string;
    heading: string;
    description: string;
    images: { src: string; alt: string; caption: string }[];
    linkText: string;
    linkHref: string;
  };
  halls: {
    index: string;
    label: string;
    heading: string;
    description: string;
    linkText: string;
    linkHref: string;
  };
  gallery: {
    index: string;
    label: string;
    heading: string;
    description: string;
    linkText: string;
    linkHref: string;
    panelIds: string[];
  };
  testimonials: {
    index: string;
    label: string;
    heading: string;
    sampleNotice: string;
    linkText: string;
    linkHref: string;
  };
  location: {
    index: string;
    label: string;
    heading: string;
    description: string;
    linkText: string;
    linkHref: string;
  };
}

export interface AboutPageContent {
  meta: PageMeta;
  eyebrow: string;
  title: string;
  lead: string;
  storyEyebrow: string;
  storyHeading: string;
  storyParagraphs: string[];
  storyImage: string;
  storyImageAlt: string;
  storyInsetImage: string;
  storyInsetImageAlt: string;
  pillarsEyebrow: string;
  pillarsHeading: string;
  pillars: { icon: 'heart' | 'sparkles' | 'leaf' | 'shield'; title: string; description: string }[];
  timelineEyebrow: string;
  timelineHeading: string;
  timeline: { year: string; title: string; description: string }[];
  spacesEyebrow: string;
  spacesHeading: string;
  spacesDescription: string;
  spacesImage: string;
  spacesImageAlt: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
}

export interface PagesConfig {
  home: {
    meta: PageMeta;
    hero: HeroContent;
    sections: HomeSectionCopy;
  };
  about: AboutPageContent;
  rooms: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    inventoryLabel: string;
    amenitiesHeading: string;
    policyHeading: string;
    policies: string[];
  };
  halls: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    comparisonHeading: string;
    seatingsHeading: string;
    amenitiesHeading: string;
    eventTypesHeading: string;
    eventTypes: { title: string; description: string }[];
    galleryStrip: { src: string; alt: string; caption: string }[];
    ctaHeading: string;
    ctaDescription: string;
  };
  dining: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    allFilterLabel: string;
    signatureFilterLabel: string;
    customizableFilterLabel: string;
    priceBands: { id: string; label: string; min: number; max: number | null }[];
    emptySearchLabel: string;
    resetFiltersLabel: string;
    signatureHeading: string;
    galleryHeading: string;
    trayTitle: string;
    trayEmptyLabel: string;
    traySendLabel: string;
    trayClearLabel: string;
  };
  gallery: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    allTabLabel: string;
    framesSuffix: string;
    emptyLabel: string;
    editorialHeading: string;
    editorialSubtitle: string;
  };
  testimonials: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    sortHighestLabel: string;
    sortNewestLabel: string;
    sampleBanner: string;
    leaveReviewLabel: string;
    attribution: string;
  };
  contact: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    checkInOutLabel: string;
    emailLabel: string;
    formHeading: string;
    formDescriptionWhatsapp: string;
    formDescriptionPhone: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    phoneFieldLabel: string;
    phonePlaceholder: string;
    interestLabel: string;
    interests: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitWhatsappLabel: string;
    submitCallLabel: string;
    submittedHeadingWhatsapp: string;
    submittedBodyWhatsapp: string;
    submittedHeadingPhone: string;
    submittedBodyPhone: string;
    sendAnotherLabel: string;
    mapHeading: string;
    mapApproxNote: string;
    errors: {
      nameRequired: string;
      messageRequired: string;
      emailInvalid: string;
    };
  };
}
