export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string | null;
  alt: string;
  caption?: string | null;
  orientation: 'landscape' | 'portrait' | 'square';
  width: number;
  height: number;
  featured?: boolean;
}

export interface GalleryCategory {
  id: string;
  label: string;
  description: string | null;
  items: GalleryMediaItem[];
}
