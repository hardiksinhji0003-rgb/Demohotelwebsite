export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Exterior & Arrival' | 'Interiors & Lounge' | 'Accommodations';
  caption: string;
  aspectClass?: string;
}

export interface RoomShowcaseItem {
  id: string;
  label: string;
  title: string;
  image: string;
  imageAlt: string;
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
  heroExterior: '/src/assets/images/hero_hotel_exterior_1796207355375.jpg',
  receptionLobby: '/src/assets/images/about_reception_lobby_1796207355138.jpg',
  roomPrimary: '/src/assets/images/room_signature_suite_1796207356329.jpg',
  roomSecondary: '/src/assets/images/room_executive_accommodation_1796207356427.jpg',
  loungeCorridor: '/src/assets/images/gallery_lounge_corridor_1796207357525.jpg',
  eveningPortico: '/src/assets/images/gallery_evening_portico_1796207357787.jpg',
};

export const ROOM_SHOWCASES: RoomShowcaseItem[] = [
  {
    id: 'sanctuary-one',
    label: 'Guest Accommodation · View I',
    title: 'Tranquil King Chamber',
    image: HOTEL_IMAGES.roomPrimary,
    imageAlt:
      'Hotel K Villa king bedroom interior with ivory linens, midnight navy headboard, and warm brass bedside lighting',
    description:
      'Thoughtfully composed guest quarters featuring layered ivory bedding, warm bedside illumination, and quiet acoustic insulation designed for restorative nights in Sarkhej.',
    highlights: [
      'Calm evening lighting & draped privacy',
      'Dedicated seating corner for reading or work',
      'Rates & availability confirmed directly upon enquiry',
    ],
  },
  {
    id: 'sanctuary-two',
    label: 'Guest Accommodation · View II',
    title: 'Warm Timber Guest Suite',
    image: HOTEL_IMAGES.roomSecondary,
    imageAlt:
      'Hotel K Villa guest room interior with warm walnut paneling, daylight curtains, and study desk',
    description:
      'Clean architectural lines meet natural timber warmth and a dedicated writing desk, tailored for corporate travelers visiting Sarkhej, SG Highway, or nearby industrial corridors.',
    highlights: [
      'Natural daylight drapery & writing desk',
      'Maintained interiors with attentive housekeeping',
      'Direct phone & WhatsApp booking assistance',
    ],
  },
];

export const VERIFIED_SERVICES: VerifiedServiceItem[] = [
  {
    index: '01',
    title: 'Direct Reception & Booking Desk',
    description:
      'Connect directly with our hospitality desk on +91 95589 86122 by phone or WhatsApp for immediate room availability, tailored stay guidance, and arrival coordination.',
    span: 'wide',
  },
  {
    index: '02',
    title: 'Ujala Circle Highway Connectivity',
    description:
      'Positioned at R.R. Estate near Jaipur Golden Transport in Sarkhej, offering direct access to SG Highway, Sardar Patel Ring Road, and regional transit corridors.',
    span: 'standard',
  },
  {
    index: '03',
    title: 'Well-Appointed Guest Chambers',
    description:
      'Clean, tranquil interiors with thoughtful lighting, fresh ivory linens, and quiet comfort tailored for both business and family stays.',
    span: 'standard',
  },
  {
    index: '04',
    title: 'Welcoming Lobby & Arrival Assistance',
    description:
      'An understated, serene reception space supported by verified Google Maps routing so every guest arrives smoothly without urban navigation friction.',
    span: 'wide',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'facade-twilight',
    src: HOTEL_IMAGES.heroExterior,
    alt: 'Hotel K Villa architectural exterior illuminated at twilight',
    title: 'Twilight Architectural Facade',
    category: 'Exterior & Arrival',
    caption: 'Warm architectural lighting welcomes arriving guests at dusk in Sarkhej.',
  },
  {
    id: 'reception-interior',
    src: HOTEL_IMAGES.receptionLobby,
    alt: 'Hotel K Villa reception desk and lounge seating area',
    title: 'Reception & Guest Lounge',
    category: 'Interiors & Lounge',
    caption: 'Walnut timber, dark marble surfaces, and attentive hospitality at check-in.',
  },
  {
    id: 'bedroom-king',
    src: HOTEL_IMAGES.roomPrimary,
    alt: 'Guest bedroom with tailored navy headboard and ivory bedding',
    title: 'King Chamber Interior',
    category: 'Accommodations',
    caption: 'Crisp ivory textiles paired with midnight navy and brushed brass accents.',
  },
  {
    id: 'bedroom-timber',
    src: HOTEL_IMAGES.roomSecondary,
    alt: 'Modern guest room with walnut paneling and natural daylight',
    title: 'Timber Suite & Study Desk',
    category: 'Accommodations',
    caption: 'Quiet workspace and daylight-filtered drapery for focused business stays.',
  },
  {
    id: 'corridor-lounge',
    src: HOTEL_IMAGES.loungeCorridor,
    alt: 'Hotel interior corridor and quiet guest seating alcove',
    title: 'Gallery Corridor & Alcove',
    category: 'Interiors & Lounge',
    caption: 'Ambient gold sconces along midnight-toned corridors leading to guest rooms.',
  },
  {
    id: 'arrival-portico',
    src: HOTEL_IMAGES.eveningPortico,
    alt: 'Illuminated hotel arrival driveway and covered portico at dusk',
    title: 'Covered Arrival Portico',
    category: 'Exterior & Arrival',
    caption: 'Convenient evening drop-off and arrival court near Ujala Circle.',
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
