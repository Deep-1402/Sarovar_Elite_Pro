export interface SeatingOption {
  label: string;
  capacity: number | null;
}

export interface HallOption {
  id: string;
  name: string;
  tagline: string | null;
  capacity: number | null;
  capacityLabel: string | null;
  areaSqFt: number | null;
  floor: string | null;
  pricePerEvent: number | null;
  priceUnit: string | null;
  idealFor: string[];
  seatings: SeatingOption[];
  description: string | null;
  amenities: string[];
  images: string[];
  whatsappEnabled?: boolean;
  ctaMessage: string | null;
  featured?: boolean;
}
