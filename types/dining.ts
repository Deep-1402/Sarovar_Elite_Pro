export interface DishItem {
  id: string;
  name: string;
  price: number | null;
  quantity: string | null;
  subcategory?: string | null;
  isVeg: boolean;
  isCustomizable?: boolean;
  featured?: boolean;
  description?: string | null;
  image?: string | null;
  whatsappEnabled?: boolean;
}

export interface CuisineCategory {
  id: string;
  name: string;
  shortLabel?: string;
  description: string | null;
  note?: string | null;
  items: DishItem[];
}

export interface DiningConfig {
  restaurantName: string;
  subtitle: string | null;
  pureVegStatement: string | null;
  hours: string | null;
  heroImages: {
    primary: string;
    primaryAlt: string;
    secondary: string;
    secondaryAlt: string;
    flame?: string | null;
    flameAlt?: string | null;
  };
  signatureHighlights: {
    src: string;
    alt: string;
    title: string;
    caption: string | null;
  }[];
  whatsappEnabled?: boolean;
  categories: CuisineCategory[];
}
