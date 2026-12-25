export interface PhoneContact {
  id: string;
  label?: string | null;
  display?: string | null;
  tel?: string | null;
  whatsappNumber?: string | null;
  isPrimary?: boolean;
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'youtube' | 'twitter' | 'tripadvisor';
  url: string | null;
  handle?: string | null;
}

export interface NearbyLocation {
  icon: 'train' | 'graduationCap' | 'wheat' | 'umbrella' | 'plane' | 'bus' | 'building' | 'landmark' | 'compass';
  value: string;
  label: string;
  highlight: boolean;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  subTagline: string;
  estYear: number | null;
  city: string;
  state: string;
  address: string;
  receptionHours: string | null;
  checkIn: string | null;
  checkOut: string | null;
  totalRooms: number | null;
  isPureVeg: boolean;
  pureVegLabel: string | null;
  /** Master kill-switch for ALL WhatsApp buttons, picker modal, FAB & order tray */
  whatsappEnabled: boolean;
  whatsappDefaultMessage: string | null;
  phones: PhoneContact[];
  email: string | null;
  googleRating: number | null;
  googleReviewCount: number | null;
  googleReviewUrl: string | null;
  googleProfileUrl: string | null;
  googleMapsUrl: string | null;
  mapCoordinates: {
    lat: number | null;
    lng: number | null;
    coordinatesVerified?: boolean;
    note?: string | null;
  };
  socials: SocialLink[];
  nearbyLocations: {
    sectionLabel: { index: string; label: string };
    heading: string;
    description: string;
    locations: NearbyLocation[];
  };
  ui: {
    bookNowLabel: string;
    callLabel: string;
    enquireLabel: string;
    whatsappCtaLabel: string;
    whatsappPickerTitle: string;
    whatsappFabLabel: string;
    viewDetailsLabel: string;
    viewAllLabel: string;
    directionsLabel: string;
    priceOnRequestLabel: string;
    customQuoteLabel: string;
    copyrightSuffix: string;
    quickLinksHeading: string;
    contactHeading: string;
    connectHeading: string;
    footerBlurb: string;
    menuLabel: string;
    closeLabel: string;
    loadingLabel: string;
  };
}
