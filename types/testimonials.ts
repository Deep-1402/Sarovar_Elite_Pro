export interface Testimonial {
  id: string;
  authorName: string;
  authorRole?: string | null;
  authorPhotoUrl?: string | null;
  rating: number | null;
  text: string;
  stayType?: string | null;
  date: string | null;
  source: 'google' | 'guest' | 'direct';
  isSample?: boolean;
}
