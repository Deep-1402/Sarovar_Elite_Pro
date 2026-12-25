import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Generates data/gallery.json from exact sharp output dimensions (scripts/media-manifest.json)
 * into 4 crisp categories — ZERO "Instagram" category, ZERO videos!
 */
const ROOT = process.cwd();
const manifest = JSON.parse(await fs.readFile(path.join(ROOT, 'scripts', 'media-manifest.json'), 'utf8'));
const byFile = new Map(manifest.map((m) => [m.file, m]));

const META = {
  rooms: {
    label: 'Rooms',
    description: 'Warm walnut calm, olive-velvet seating, midnight lounges, and private balconies across 26 keys.',
    items: [
      ['suite-olive-wide', '/media/rooms/suite-olive-wide.webp', 'Olive-velvet suite wide view with fluted ivory paneling, botanical headboard, and balcony doors', 'Botanical Olive Suite'],
      ['suite-olive-lounge', '/media/rooms/suite-olive-lounge.webp', 'Olive velvet sofa and marble coffee table with burnt-sienna abstract art inside Sarovar Elite', 'Elite Lounge Corner'],
      ['suite-olive-bed-detail', '/media/rooms/suite-olive-bed-detail.webp', 'Closer view of botanical wallpaper headboard, crisp white linens, and nightstand in the Elite Suite', 'Botanical Headboard Detail'],
      ['room-rattan-olive-corner', '/media/rooms/room-rattan-olive-corner.webp', 'Rattan-framed olive velvet armchair beside king bed and floral headboard accent wall', 'Cane & Olive Suite Accent'],
      ['room-navy-suite-day', '/media/rooms/room-navy-suite-day.webp', 'Bright daylight Executive Suite with midnight-navy armchair, dresser, and king bed', 'Executive Suite · Daylight'],
      ['room-navy-suite-evening', '/media/rooms/room-navy-suite-evening.webp', 'Warm evening glow inside Executive Suite showing backlit walnut headboard and navy seating', 'Executive Suite · Evening Glow'],
      ['suite-navy-sitting-area', '/media/rooms/suite-navy-sitting-area.webp', 'Junior Suite living lounge featuring midnight-navy sofa, ombre rug, and marble coffee table', 'Junior Suite Living Lounge'],
      ['room-navy-king-day', '/media/rooms/room-navy-king-day.webp', 'Walnut and beige king bedroom with navy ottoman bench and blackout drapery', 'Deluxe King Room · Day'],
      ['room-navy-king-evening', '/media/rooms/room-navy-king-evening.webp', 'Calm evening lighting across king bed, walnut paneling, and cove ceiling', 'Deluxe King Room · Evening'],
      ['room-navy-balcony-view', '/media/rooms/room-navy-balcony-view.webp', 'King bedroom opening through full glass sliding doors to a private furnished balcony', 'Balcony Daylight View'],
      ['room-private-balcony', '/media/rooms/room-private-balcony.webp', 'Private open-air balcony with woven chairs, cone table, slatted ceiling, and NH 48 vista', 'Private Open-Air Balcony'],
    ],
  },
  lobby: {
    label: 'Lobby & Spaces',
    description: 'Our NH 48 arrival facade, double-height atrium, sculpted brass chandelier, and marble rain-shower baths.',
    items: [
      ['lobby-reception-chandelier', '/media/lobby/lobby-reception-chandelier.webp', 'Sculpted wave brass chandelier suspended above flamed terracotta marble reception desk', 'Reception & Wave Chandelier'],
      ['lobby-atrium-lounge', '/media/lobby/lobby-atrium-lounge.webp', 'Double-height lobby atrium with curved midnight-navy and ivory sofas and mezzanine rail', 'Double-Height Atrium Lounge'],
      ['exterior-facade-day', '/media/lobby/exterior-facade-day.webp', 'Daylight exterior facade of Sarovar Elite on NH 48 Grid Road in Kabilpore, Navsari', 'NH 48 Arrival Facade'],
      ['lobby-entrance-planters', '/media/lobby/lobby-entrance-planters.webp', 'Architectural glass entry framed by three ceramic planters and lush tropical foliage', 'Welcome Planters & Entry'],
      ['washroom-rain-shower', '/media/lobby/washroom-rain-shower.webp', 'Marble guest washroom featuring glass rain-shower enclosure, dusty-rose door, and backlit mirror', 'Rain Shower & Rose-Taupe Bath'],
      ['washroom-vanity-angle', '/media/lobby/washroom-vanity-angle.webp', 'Stone-marble vanity counter with slatted teak ceiling, hair dryer, and botanical toiletries', 'Marble Vanity & Teak Ceiling'],
      ['washroom-marble-portrait', '/media/lobby/washroom-marble-portrait.webp', 'Portrait view of spotless marble washroom with glowing circular mirror and warm ceiling', 'Spa-Style Guest Washroom'],
    ],
  },
  banquet: {
    label: 'Banquet & Events',
    description: 'Air-conditioned celebration venues tailored for 50, 100, and 300 guests under one roof.',
    items: [
      ['banquet-wedding-stage', '/media/banquet/banquet-wedding-stage.webp', 'Wedding stage inside The Sarovar Grand featuring twin gold royal chairs, floral arch, and crimson platform', 'Signature Wedding Stage'],
      ['banquet-round-tables', '/media/banquet/banquet-round-tables.webp', 'Champagne-linen round-table banquet seating illuminated by warm brass wall sconces', 'Round-Table Banquet Setup'],
    ],
  },
  dining: {
    label: 'Dining',
    description: 'Sarovar Kathiyawadi — cognac-leather dining, live wok craft, signature plates, and handcrafted mocktails.',
    items: [
      ['dining-hall-interiors', '/media/dining/dining-hall-interiors.webp', 'Main restaurant dining hall dressed in cognac leather chairs, dark marble tables, and hanging ferns', 'Sarovar Kathiyawadi Dining Hall'],
      ['dining-mocktail-counter', '/media/dining/dining-mocktail-counter.webp', 'Mocktail counter bar with fluted stone front, hanging greenery, and marble-top seating', 'Artisan Mocktail Counter'],
      ['dining-signature-spread', '/media/dining/dining-signature-spread.webp', 'Complete pure-vegetarian table spread of curries, naan, starters, pasta, fried rice, and mocktails', 'Pure-Veg Feast Spread'],
      ['dish-paneer-signature', '/media/dining/dish-paneer-signature.webp', 'Server presenting star-plated Special Sarovar Elite Paneer garnished with fresh herbs', 'Special Sarovar Elite Paneer'],
      ['dish-paneer-tikka-platter', '/media/dining/dish-paneer-tikka-platter.webp', 'Overhead close-up of smoky paneer tikka dipped in vibrant green mint chutney', 'Tandoor Paneer Tikka'],
      ['dish-pink-sauce-pasta', '/media/dining/dish-pink-sauce-pasta.webp', 'Pink sauce pasta topped with melted cheese, olives, and crisp garlic bread', 'Pink Sauce Pasta'],
      ['dish-cheese-rice', '/media/dining/dish-cheese-rice.webp', 'Spiced vegetarian fried rice baked under melting cheese on a marble plate', 'Cheese-Baked Fried Rice'],
      ['dish-garden-salad', '/media/dining/dish-garden-salad.webp', 'Freshly carved cucumber, carrot, beetroot, and tomato-rose garden salad bowl', 'Carved Garden Salad'],
      ['mocktail-berry-coupe', '/media/dining/mocktail-berry-coupe.webp', 'Crimson berry coupe mocktail garnished with fresh citrus on black bar slate', 'Berry Coupe Mocktail'],
      ['mocktail-blue-citrus', '/media/dining/mocktail-blue-citrus.webp', 'Vibrant blue citrus mocktail with lemon wheel garnish served chilled', 'Blue Citrus Cooler'],
      ['dining-wok-flame', '/media/dining/dining-wok-flame.webp', 'High-flame live wok cooking inside the Sarovar Kathiyawadi kitchen', 'Live Wok Kitchen Craft'],
    ],
  },
};

const categories = Object.entries(META).map(([id, cfg]) => ({
  id,
  label: cfg.label,
  description: cfg.description,
  items: cfg.items.map(([itemId, src, alt, caption]) => {
    const info = byFile.get(src);
    if (!info) throw new Error(`Missing media-manifest entry for ${src}`);
    return {
      id: itemId,
      type: 'image',
      src,
      poster: null,
      alt,
      caption,
      orientation: info.orientation,
      width: info.w,
      height: info.h,
      featured: false,
    };
  }),
}));

await fs.writeFile(path.join(ROOT, 'data', 'gallery.json'), JSON.stringify(categories, null, 2), 'utf8');
const total = categories.reduce((s, c) => s + c.items.length, 0);
console.log(`SUCCESS: Generated data/gallery.json with ${categories.length} categories and ${total} exact-dimension images.`);
