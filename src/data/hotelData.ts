export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Exterior & Reception' | 'Guest Rooms' | 'Bath & Details';
  caption: string;
  objectPosition?: string;
  scaleCrop?: boolean;
}

export interface RoomAngle {
  src: string;
  alt: string;
  label: string;
}

export interface RoomShowcaseItem {
  id: string;
  label: string;
  title: string;
  angles: RoomAngle[];
  description: string;
  highlights: string[];
}

export interface VerifiedServiceItem {
  index: string;
  title: string;
  description: string;
  span?: 'wide' | 'standard';
}

export interface NearbyPlaceItem {
  index: string;
  name: string;
  area: string;
  description: string;
}

export const HOTEL_INFO = {
  name: 'HOTEL K VILLA',
  displayName: 'Hotel K Villa',
  shortLocation: 'Sarkhej, Ahmedabad',
  address:
    'Ujala Circle, Near Jaipur Golden Transport, R.R. Estate, Sarkhej, Ahmedabad, Gujarat 382210, India',
  phoneDisplay: '+91 95589 86122',
  phoneHref: 'tel:+919558986122',
  whatsappNumber: '919558986122',
  whatsappHref:
    'https://wa.me/919558986122?text=Hello%20Hotel%20K%20Villa%2C%20I%20would%20like%20to%20enquire%20about%20stay%20availability%20and%20rates.',
  googleMapsUrl: 'https://maps.app.goo.gl/4WahmNbTu3CDcEpY6',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Hotel%20K%20Villa%20Ujala%20Circle%20Sarkhej%20Ahmedabad%20382210&t=&z=15&ie=UTF8&iwloc=&output=embed',
  ratingScore: '4.9',
  ratingScale: '5',
  reviewCount: 11,
};

export const HOTEL_IMAGES = {
  logoThumb: '/assets/optimized/logo_thumb.webp',
  exterior: '/assets/optimized/image_f458d6cc.webp',
  receptionLobby: '/assets/optimized/image_7c8f4372.webp',
  bathroom: '/assets/optimized/image_4306a932.webp',
  roomTanSide: '/assets/optimized/image_7164a4c7.webp',
  roomTanFront: '/assets/optimized/image_0ba0fe28.webp',
  roomTanWide: '/assets/optimized/image_324d15f6.webp',
  roomTanCushionDetail: '/assets/optimized/image_1fab49e9.webp',
  roomEmeraldFront: '/assets/optimized/image_260dc143.webp',
  roomEmeraldMirror: '/assets/optimized/image_df8fb3d0.webp',
  roomEmeraldWindow: '/assets/optimized/image_dec286f9.webp',
  roomBurgundySide: '/assets/optimized/image_9046e13b.webp',
  roomBurgundyFront: '/assets/optimized/image_2cd56d08.webp',
  roomBurgundyWindow: '/assets/optimized/image_1c092011.webp',
};

export function getFallbackImageUrl(webpSrc: string): string {
  if (webpSrc.endsWith('logo_thumb.webp')) {
    return '/assets/aistudio/image_7c8f4372.png';
  }
  return webpSrc
    .replace('/assets/optimized/', '/assets/aistudio/')
    .replace(/\.webp$/, '.png');
}

export const ROOM_SHOWCASES: RoomShowcaseItem[] = [
  {
    id: 'ivory-champagne-wing',
    label: 'AC & Non-AC Options · View I',
    title: 'Champagne Tufted Chamber',
    angles: [
      {
        src: HOTEL_IMAGES.roomTanFront,
        alt: 'Hotel K Villa bedroom with champagne beige tufted headboard and golden window drapery',
        label: 'Front View',
      },
      {
        src: HOTEL_IMAGES.roomTanSide,
        alt: 'Side perspective showing wall-mounted flat-screen TV, mirror, and fresh white bedding',
        label: 'TV & Lounge',
      },
      {
        src: HOTEL_IMAGES.roomTanWide,
        alt: 'Wide interior view showing marble-finish flooring and recessed ceiling lighting',
        label: 'Full Room',
      },
    ],
    description:
      'Bright, clean guest chambers featuring a quilted champagne-tone headboard, marble-finish accent wall, wall-mounted flat-screen TV, and bedside intercom.',
    highlights: [
      'Available in AC & Non-AC configurations',
      'Wall-mounted TV, mirror & bedside intercom',
      'Rates & availability confirmed directly upon enquiry',
    ],
  },
  {
    id: 'emerald-wave-wing',
    label: 'AC & Non-AC Options · View II',
    title: 'Emerald Accent Chamber',
    angles: [
      {
        src: HOTEL_IMAGES.roomEmeraldFront,
        alt: 'Hotel K Villa guest room featuring emerald botanical wall and sculpted wave headboard',
        label: 'Front View',
      },
      {
        src: HOTEL_IMAGES.roomEmeraldWindow,
        alt: 'Guest room showing curtained window, ceiling fan, and LED tray lighting',
        label: 'Window View',
      },
      {
        src: HOTEL_IMAGES.roomEmeraldMirror,
        alt: 'Wide room view showing vanity mirror, flat-screen TV, and crisp linens',
        label: 'Mirror & TV',
      },
    ],
    description:
      'Contemporary accommodation framed by an emerald botanical feature wall, sculpted slate-blue headboard, bright LED tray ceiling, and calm marble flooring.',
    highlights: [
      'Crisp white linens with tailored contrast runner',
      'Recessed LED ceiling lighting & ceiling fan',
      'Direct phone & WhatsApp booking support',
    ],
  },
  {
    id: 'burgundy-heritage-wing',
    label: 'AC & Non-AC Options · View III',
    title: 'Burgundy Tufted Chamber',
    angles: [
      {
        src: HOTEL_IMAGES.roomBurgundyFront,
        alt: 'Hotel K Villa bedroom with deep burgundy diamond-tufted headboard and gold-draped window',
        label: 'Front View',
      },
      {
        src: HOTEL_IMAGES.roomBurgundySide,
        alt: 'Side view of burgundy headboard room with flat-screen TV and mirror panel',
        label: 'TV & Mirror',
      },
      {
        src: HOTEL_IMAGES.roomBurgundyWindow,
        alt: 'Wide angle of burgundy headboard chamber with bedside intercom and window curtains',
        label: 'Full Room',
      },
    ],
    description:
      'Warm, inviting guest room finished with a diamond-tufted burgundy headboard, patterned wall panels, full-length dressing mirror, and quiet window drapery.',
    highlights: [
      'Marble-look bedside ledges & intercom phone',
      'Attached tiled bathroom with geyser hot water',
      'Direct desk confirmation at +91 95589 86122',
    ],
  },
];

export const VERIFIED_SERVICES: VerifiedServiceItem[] = [
  {
    index: '01',
    title: 'AC & Non-AC Guest Rooms',
    description:
      'Choose between air-conditioned and non-AC accommodations suited to your preference and stay budget, confirmed directly with our reception desk on +91 95589 86122.',
    span: 'wide',
  },
  {
    index: '02',
    title: 'Reception Desk & CCTV Security',
    description:
      'Welcoming marble reception lounge equipped with round-the-clock CCTV monitoring, fire safety systems, and attentive arrival assistance.',
    span: 'standard',
  },
  {
    index: '03',
    title: 'Attached Bath With Hot Water Geyser',
    description:
      'Spotless tiled private bathrooms fitted with modern shower fixtures, washbasin, and dedicated water heater geyser for reliable hot water.',
    span: 'standard',
  },
  {
    index: '04',
    title: 'In-Room TV, Intercom & Ujala Circle Access',
    description:
      'Every showcased chamber includes wall-mounted television, full-length mirror, ceiling fan, LED lighting, and bedside intercom—located minutes off Sarkhej’s Ujala Circle.',
    span: 'wide',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'hotel-exterior',
    src: HOTEL_IMAGES.exterior,
    alt: 'Hotel K. Villa building exterior in Sarkhej showing illuminated sign and facade',
    title: 'Hotel K. Villa Exterior',
    category: 'Exterior & Reception',
    caption: 'Illuminated twilight facade featuring Hotel K. Villa signage and warm architectural uplighting.',
    objectPosition: 'object-top',
  },
  {
    id: 'reception-desk',
    src: HOTEL_IMAGES.receptionLobby,
    alt: 'Marble reception desk and patterned lobby interior at Hotel K Villa',
    title: 'Marble Reception Lounge',
    category: 'Exterior & Reception',
    caption: 'Backlit dark marble front desk, geometric feature wall, CCTV monitoring, and cove lighting.',
    objectPosition: 'object-center',
  },
  {
    id: 'tan-front',
    src: HOTEL_IMAGES.roomTanFront,
    alt: 'Champagne tufted headboard bedroom front view',
    title: 'Champagne Chamber — Front View',
    category: 'Guest Rooms',
    caption: 'Symmetrical double bedding with warm champagne headboard and marble side ledges.',
  },
  {
    id: 'tan-side',
    src: HOTEL_IMAGES.roomTanSide,
    alt: 'Champagne chamber side angle with wall TV and mirror',
    title: 'Champagne Chamber — Entertainment & Vanity',
    category: 'Guest Rooms',
    caption: 'Wall-mounted flat-screen TV on textured marble paneling with dressing mirror.',
  },
  {
    id: 'tan-wide',
    src: HOTEL_IMAGES.roomTanWide,
    alt: 'Wide interior perspective of champagne guest room',
    title: 'Champagne Chamber — Wide Perspective',
    category: 'Guest Rooms',
    caption: 'Clean tiled floor, framed wall art, and bright ceiling tray illumination.',
  },
  {
    id: 'tan-cushions',
    src: HOTEL_IMAGES.roomTanCushionDetail,
    alt: 'Close-up of tufted beige headboard and brocade gold throw cushions',
    title: 'Bedding & Brocade Cushion Detail',
    category: 'Bath & Details',
    caption: 'Quilted upholstery paired with crisp white linens and gold-toned cushions.',
    scaleCrop: true,
  },
  {
    id: 'emerald-front',
    src: HOTEL_IMAGES.roomEmeraldFront,
    alt: 'Emerald botanical accent wall bedroom with sculpted headboard',
    title: 'Emerald Chamber — Front View',
    category: 'Guest Rooms',
    caption: 'Fresh emerald botanical wall paired with a sculpted slate-blue headboard.',
  },
  {
    id: 'emerald-mirror',
    src: HOTEL_IMAGES.roomEmeraldMirror,
    alt: 'Emerald chamber showing vanity mirror and flat-screen TV',
    title: 'Emerald Chamber — Mirror & TV Wall',
    category: 'Guest Rooms',
    caption: 'Expansive vanity mirror and dark stone-patterned TV feature panel.',
  },
  {
    id: 'emerald-window',
    src: HOTEL_IMAGES.roomEmeraldWindow,
    alt: 'Emerald chamber showing curtained window and bedside intercom',
    title: 'Emerald Chamber — Daylight Window',
    category: 'Guest Rooms',
    caption: 'Draped window, ceiling fan, and bedside intercom connectivity.',
  },
  {
    id: 'burgundy-front',
    src: HOTEL_IMAGES.roomBurgundyFront,
    alt: 'Burgundy diamond-tufted headboard bedroom front view',
    title: 'Burgundy Chamber — Front View',
    category: 'Guest Rooms',
    caption: 'Diamond-tufted burgundy headboard with warm golden window curtains.',
  },
  {
    id: 'burgundy-side',
    src: HOTEL_IMAGES.roomBurgundySide,
    alt: 'Burgundy chamber side view showing TV and mirror',
    title: 'Burgundy Chamber — Media Panel',
    category: 'Guest Rooms',
    caption: 'Wall-mounted television and marble-effect ledge opposite the bed.',
  },
  {
    id: 'burgundy-window',
    src: HOTEL_IMAGES.roomBurgundyWindow,
    alt: 'Burgundy chamber wide view showing window and bedside phone',
    title: 'Burgundy Chamber — Full Layout',
    category: 'Guest Rooms',
    caption: 'Spacious tiled layout with bedside telephone and clean architectural trim.',
  },
  {
    id: 'attached-bathroom',
    src: HOTEL_IMAGES.bathroom,
    alt: 'Hotel K Villa clean attached bathroom with geyser water heater and shower',
    title: 'Attached Bathroom & Hot Water Geyser',
    category: 'Bath & Details',
    caption: 'Spotless tiled private bath featuring geyser hot water, overhead shower, and washbasin.',
  },
];

export const NEARBY_ATTRACTIONS: NearbyPlaceItem[] = [
  {
    index: '01',
    name: 'Sarkhej Roza',
    area: 'Sarkhej Heritage Precinct',
    description:
      'A celebrated 15th-century architectural complex of mosques, pavilions, and courtyards—often admired for its serene stone latticework and historic water tank.',
  },
  {
    index: '02',
    name: 'Ujala Circle & SG Highway',
    area: 'Immediate Sarkhej Junction',
    description:
      'One of western Ahmedabad’s key arterial intersections connecting guests swiftly to commercial hubs, corporate campuses, and Sarkhej–Gandhinagar Highway.',
  },
  {
    index: '03',
    name: 'Sanand Industrial & Auto Corridor',
    area: 'West Ahmedabad · Sarkhej–Sanand Road',
    description:
      'Direct highway linkage along the Sarkhej–Sanand stretch, convenient for visiting executives, engineering consultants, and logistics partners.',
  },
  {
    index: '04',
    name: 'Sabarmati Riverfront',
    area: 'Central Ahmedabad',
    description:
      'Expansive riverside promenades, landscaped gardens, and civic event venues spanning the heart of Ahmedabad.',
  },
  {
    index: '05',
    name: 'City Transit Gateways',
    area: 'Airport & Rail Connectivity',
    description:
      'Accessible connectivity to Sardar Vallabhbhai Patel International Airport and Ahmedabad Junction (Kalupur) Railway Station via ring road corridors.',
  },
];
