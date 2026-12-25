export interface RoomOption {
  id: string;
  category: 'Deluxe' | 'Elite' | 'Executive' | 'Junior Suite';
  name: string;
  tagline: string | null;
  roomCount: number | null;
  pricePerNight: number | null;
  priceUnit: string | null;
  maxGuests: number | null;
  beds: string | null;
  sizeSqFt: number | null;
  view: string | null;
  accentColor?: string | null;
  description: string | null;
  amenities: string[];
  images: string[];
  whatsappEnabled?: boolean;
  ctaMessage: string | null;
  featured?: boolean;
}
