import type { Metadata } from 'next';
import RoomShowcase from '@/components/rooms/RoomShowcase';
import pagesData from '@/data/pages.json';
import roomsData from '@/data/rooms.json';
import type { PagesConfig, RoomOption } from '@/types';

const copy = (pagesData as PagesConfig).rooms;
const rooms = roomsData as RoomOption[];

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function RoomsPage() {
  return <RoomShowcase rooms={rooms} copy={copy} />;
}
