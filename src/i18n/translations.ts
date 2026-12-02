export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  englishName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', englishName: 'English' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', shortLabel: 'ગુજ', englishName: 'Gujarati' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'हिन्दी', englishName: 'Hindi' },
];

export interface TranslationContent {
  nav: {
    about: string;
    rooms: string;
    services: string;
    gallery: string;
    contact: string;
    enquireNow: string;
    home: string;
    aboutHotel: string;
    amenities: string;
    experience: string;
    nearby: string;
    location: string;
    callLabel: string;
    whatsappEnquiry: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    locationTag: string;
    roomsTag: string;
    ratingSuffix: string;
    headline: string;
    subtitle: string;
    callCta: string;
    whatsappCta: string;
    exploreRooms: string;
    address: string;
    frameLocation: string;
  };
  about: {
    kicker: string;
    headline: string;
    paragraph1: string;
    paragraph2: string;
    verifiedLocationLabel: string;
    shortAddress: string;
    directDeskLabel: string;
    googleRatingLabel: string;
    reviewsWord: string;
    sendEnquiryCta: string;
    viewMapsCta: string;
  };
  rooms: {
    kicker: string;
    headline: string;
    subtitle: string;
    enquireBtn: string;
    whatsappBtn: string;
    callDeskAria: string;
    cards: {
      id: string;
      label: string;
      title: string;
      description: string;
      angleLabels: [string, string, string];
      highlights: [string, string, string];
    }[];
  };
  amenities: {
    kicker: string;
    headline: string;
    subtitle: string;
    items: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  experience: {
    kicker: string;
    headline: string;
    body: string;
    ratingHeading: string;
    basedOnPrefix: string;
    basedOnSuffix: string;
    viewReviewsLink: string;
    speakDeskBtn: string;
    messageWhatsappBtn: string;
  };
  gallery: {
    kicker: string;
    headline: string;
    categories: {
      all: string;
      exteriorReception: string;
      guestRooms: string;
      bathDetails: string;
    };
    closePreview: string;
    prevPhoto: string;
    nextPhoto: string;
    photos: Record<string, { title: string; caption: string }>;
  };
  attractions: {
    kicker: string;
    headline: string;
    subtitle: string;
    items: {
      index: string;
      name: string;
      area: string;
      description: string;
    }[];
  };
  location: {
    kicker: string;
    headline: string;
    addressLabel: string;
    address: string;
    landmarkLabel: string;
    landmarkText: string;
    getDirections: string;
    copyAddress: string;
    copiedAddress: string;
  };
  contact: {
    kicker: string;
    headline: string;
    subtitle: string;
    telephoneLabel: string;
    whatsappDeskLabel: string;
    chatWhatsapp: string;
    addressLabel: string;
    formTitle: string;
    requiredNote: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: {
      availability: string;
      corporate: string;
      directions: string;
      general: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    orCallDirectly: string;
    errors: {
      name: string;
      phone: string;
      email: string;
      message: string;
    };
    success: {
      title: string;
      thankYouPrefix: string;
      thankYouSuffix: string;
      contactField: string;
      topicField: string;
      messageField: string;
      sendWhatsappBtn: string;
      callDeskBtn: string;
      newEnquiryBtn: string;
    };
    roomPrefillPrefix: string;
  };
  footer: {
    exploreHeading: string;
    directDeskHeading: string;
    whatsappDesk: string;
    directionsLink: string;
    copyrightSuffix: string;
    subLocation: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationContent> = {
  en: {
    nav: {
      about: 'About',
      rooms: 'Rooms',
      services: 'Services',
      gallery: 'Gallery',
      contact: 'Contact',
      enquireNow: 'Enquire Now',
      home: 'Home',
      aboutHotel: 'About Hotel',
      amenities: 'Amenities',
      experience: 'Guest Experience',
      nearby: 'Nearby Places',
      location: 'Location',
      callLabel: 'Call',
      whatsappEnquiry: 'WhatsApp Enquiry',
      languageLabel: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      locationTag: 'Sarkhej, Ahmedabad',
      roomsTag: 'AC & Non-AC Rooms',
      ratingSuffix: 'Google Rating',
      headline: 'Refined Comfort & Warm Hospitality at Hotel K Villa',
      subtitle:
        'Situated at Ujala Circle, R.R. Estate in Sarkhej, Hotel K Villa welcomes business and family travelers with spotless AC and Non-AC rooms, attentive front-desk care, and direct booking support.',
      callCta: 'Call',
      whatsappCta: 'WhatsApp Enquiry',
      exploreRooms: 'Explore Rooms',
      address:
        'Ujala Circle, Near Jaipur Golden Transport, R.R. Estate, Sarkhej, Ahmedabad, Gujarat 382210, India',
      frameLocation: 'Ujala Circle, Sarkhej',
    },
    about: {
      kicker: 'About Hotel K Villa',
      headline: 'An Intimate Sanctuary of Attentive Ahmedabad Hospitality',
      paragraph1:
        'Situated at Ujala Circle within R.R. Estate in Sarkhej, Hotel K Villa offers a calm, well-maintained retreat tailored for travelers who value poise, cleanliness, and direct personal service.',
      paragraph2:
        'From our welcoming reception lounge to tranquil guest chambers, every stay is backed by attentive direct-desk assistance—connecting guests seamlessly to Sarkhej Roza, SG Highway, and Ahmedabad’s commercial corridors.',
      verifiedLocationLabel: 'Verified Location',
      shortAddress:
        'Ujala Circle, Near Jaipur Golden Transport, R.R. Estate, Sarkhej, Ahmedabad 382210',
      directDeskLabel: 'Direct Guest Desk',
      googleRatingLabel: 'Google Rating',
      reviewsWord: 'Reviews',
      sendEnquiryCta: 'Send Stay Enquiry',
      viewMapsCta: 'View on Google Maps',
    },
    rooms: {
      kicker: 'Rooms & Accommodation',
      headline: 'Well-Appointed AC & Non-AC Guest Chambers',
      subtitle:
        'Explore real views of our guest rooms below. Room tariffs and real-time availability are confirmed directly by our reception desk.',
      enquireBtn: 'Enquire Now',
      whatsappBtn: 'WhatsApp',
      callDeskAria: 'Call front desk about',
      cards: [
        {
          id: 'ivory-champagne-wing',
          label: 'AC & Non-AC Options · View I',
          title: 'Champagne Tufted Chamber',
          description:
            'Bright, clean guest chambers featuring a quilted champagne-tone headboard, marble-finish accent wall, wall-mounted flat-screen TV, and bedside intercom.',
          angleLabels: ['Front View', 'TV & Lounge', 'Full Room'],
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
          description:
            'Contemporary accommodation framed by an emerald botanical feature wall, sculpted slate-blue headboard, bright LED tray ceiling, and calm marble flooring.',
          angleLabels: ['Front View', 'Window View', 'Mirror & TV'],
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
          description:
            'Warm, inviting guest room finished with a diamond-tufted burgundy headboard, patterned wall panels, full-length dressing mirror, and quiet window drapery.',
          angleLabels: ['Front View', 'TV & Mirror', 'Full Room'],
          highlights: [
            'Marble-look bedside ledges & intercom phone',
            'Attached tiled bathroom with geyser hot water',
            'Direct desk confirmation at +91 95589 86122',
          ],
        },
      ],
    },
    amenities: {
      kicker: 'Hospitality & Guest Services',
      headline: 'Thoughtful Essentials for an Effortless Stay',
      subtitle:
        'Every detail at Hotel K Villa is structured around calm comfort, straightforward communication, and dependable location access in Sarkhej.',
      items: [
        {
          index: '01',
          title: 'AC & Non-AC Guest Rooms',
          description:
            'Choose between air-conditioned and non-AC accommodations suited to your preference and stay budget, confirmed directly with our reception desk on +91 95589 86122.',
        },
        {
          index: '02',
          title: 'Reception Desk & CCTV Security',
          description:
            'Welcoming marble reception lounge equipped with round-the-clock CCTV monitoring, fire safety systems, and attentive arrival assistance.',
        },
        {
          index: '03',
          title: 'Attached Bath With Hot Water Geyser',
          description:
            'Spotless tiled private bathrooms fitted with modern shower fixtures, washbasin, and dedicated water heater geyser for reliable hot water.',
        },
        {
          index: '04',
          title: 'In-Room TV, Intercom & Ujala Circle Access',
          description:
            'Every showcased chamber includes wall-mounted television, full-length mirror, ceiling fan, LED lighting, and bedside intercom—located minutes off Sarkhej’s Ujala Circle.',
        },
      ],
    },
    experience: {
      kicker: 'Guest Experience',
      headline: 'Measured by Trust, Defined by Calm Hospitality',
      body: 'Whether visiting Ahmedabad for regional enterprise along Sarkhej–Sanand, family gatherings, or transit through Ujala Circle, guests rely on Hotel K Villa for consistency, quiet rest, and responsive hospitality.',
      ratingHeading: 'Verified Google Rating',
      basedOnPrefix: 'Based on',
      basedOnSuffix: 'Google reviews for Hotel K Villa, Sarkhej, Ahmedabad.',
      viewReviewsLink: 'View Property & Reviews on Google Maps',
      speakDeskBtn: 'Speak With Front Desk',
      messageWhatsappBtn: 'Message on WhatsApp',
    },
    gallery: {
      kicker: 'Photo Gallery',
      headline: 'Complete Visual Tour of Hotel K Villa',
      categories: {
        all: 'All',
        exteriorReception: 'Exterior & Reception',
        guestRooms: 'Guest Rooms',
        bathDetails: 'Bath & Details',
      },
      closePreview: 'Close image preview',
      prevPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
      photos: {
        'hotel-exterior': {
          title: 'Hotel K. Villa Exterior',
          caption: 'Illuminated twilight facade featuring Hotel K. Villa signage and warm architectural uplighting.',
        },
        'reception-desk': {
          title: 'Marble Reception Lounge',
          caption: 'Backlit dark marble front desk, geometric feature wall, CCTV monitoring, and cove lighting.',
        },
        'tan-front': {
          title: 'Champagne Chamber — Front View',
          caption: 'Symmetrical double bedding with warm champagne headboard and marble side ledges.',
        },
        'tan-side': {
          title: 'Champagne Chamber — Entertainment & Vanity',
          caption: 'Wall-mounted flat-screen TV on textured marble paneling with dressing mirror.',
        },
        'tan-wide': {
          title: 'Champagne Chamber — Wide Perspective',
          caption: 'Clean tiled floor, framed wall art, and bright ceiling tray illumination.',
        },
        'tan-cushions': {
          title: 'Bedding & Brocade Cushion Detail',
          caption: 'Quilted upholstery paired with crisp white linens and gold-toned cushions.',
        },
        'emerald-front': {
          title: 'Emerald Chamber — Front View',
          caption: 'Fresh emerald botanical wall paired with a sculpted slate-blue headboard.',
        },
        'emerald-mirror': {
          title: 'Emerald Chamber — Mirror & TV Wall',
          caption: 'Expansive vanity mirror and dark stone-patterned TV feature panel.',
        },
        'emerald-window': {
          title: 'Emerald Chamber — Daylight Window',
          caption: 'Draped window, ceiling fan, and bedside intercom connectivity.',
        },
        'burgundy-front': {
          title: 'Burgundy Chamber — Front View',
          caption: 'Diamond-tufted burgundy headboard with warm golden window curtains.',
        },
        'burgundy-side': {
          title: 'Burgundy Chamber — Media Panel',
          caption: 'Wall-mounted television and marble-effect ledge opposite the bed.',
        },
        'burgundy-window': {
          title: 'Burgundy Chamber — Full Layout',
          caption: 'Spacious tiled layout with bedside telephone and clean architectural trim.',
        },
        'attached-bathroom': {
          title: 'Attached Bathroom & Hot Water Geyser',
          caption: 'Spotless tiled private bath featuring geyser hot water, overhead shower, and washbasin.',
        },
      },
    },
    attractions: {
      kicker: 'Sarkhej & Greater Ahmedabad',
      headline: 'Notable Landmarks & Corridors Nearby',
      subtitle:
        'Conveniently situated near Ujala Circle, Hotel K Villa links guests to Sarkhej’s architectural heritage and Ahmedabad’s primary commercial arteries.',
      items: [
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
      ],
    },
    location: {
      kicker: 'Location & Arrival',
      headline: 'At Ujala Circle, Sarkhej',
      addressLabel: 'Property Address',
      address:
        'Ujala Circle, Near Jaipur Golden Transport, R.R. Estate, Sarkhej, Ahmedabad, Gujarat 382210, India',
      landmarkLabel: 'Landmark Reference',
      landmarkText:
        'Located at R.R. Estate near Jaipur Golden Transport, right off Ujala Circle with straightforward access from SG Highway and Sarkhej crossroads.',
      getDirections: 'Get Directions',
      copyAddress: 'Copy Address',
      copiedAddress: 'Copied Address',
    },
    contact: {
      kicker: 'Contact & Reservations Desk',
      headline: 'Connect Directly With Hotel K Villa',
      subtitle:
        'Reach our reception desk directly by telephone or WhatsApp for immediate tariff confirmation, room availability, and arrival guidance.',
      telephoneLabel: 'Telephone',
      whatsappDeskLabel: 'WhatsApp Desk',
      chatWhatsapp: 'Chat on WhatsApp',
      addressLabel: 'Address',
      formTitle: 'Send a Stay Enquiry',
      requiredNote: 'Fields marked with * are required so our desk can respond promptly.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'Your full name',
      phoneLabel: 'Phone / WhatsApp Number *',
      phonePlaceholder: '+91 98XXX XXXXX',
      emailLabel: 'Email Address (Optional)',
      emailPlaceholder: 'name@example.com',
      topicLabel: 'Enquiry Subject',
      topics: {
        availability: 'Stay & Room Availability',
        corporate: 'Corporate & Business Travel',
        directions: 'Directions & Arrival Support',
        general: 'General Enquiry',
      },
      messageLabel: 'Preferred Dates, Guests & Notes *',
      messagePlaceholder: 'Share your preferred check-in dates, number of guests, or any questions...',
      submitBtn: 'Submit Stay Enquiry',
      orCallDirectly: 'Or call directly:',
      errors: {
        name: 'Please enter your full name (at least 2 characters).',
        phone: 'Please enter a valid 10-digit phone or WhatsApp number.',
        email: 'Please enter a valid email address or leave it blank.',
        message: 'Please include your preferred stay dates or enquiry details.',
      },
      success: {
        title: 'Enquiry Ready for Hotel K Villa',
        thankYouPrefix: 'Thank you,',
        thankYouSuffix:
          'Your enquiry details have been validated. For immediate desk response, dispatch this enquiry directly on WhatsApp or call +91 95589 86122.',
        contactField: 'Contact:',
        topicField: 'Topic:',
        messageField: 'Message:',
        sendWhatsappBtn: 'Send via WhatsApp Now',
        callDeskBtn: 'Call Front Desk',
        newEnquiryBtn: 'New Enquiry',
      },
      roomPrefillPrefix: 'I would like to enquire about availability and rates for',
    },
    footer: {
      exploreHeading: 'Explore',
      directDeskHeading: 'Direct Desk',
      whatsappDesk: 'WhatsApp Desk',
      directionsLink: 'Google Maps Directions',
      copyrightSuffix: 'Hotel K Villa, Sarkhej, Ahmedabad. All rights reserved.',
      subLocation: 'Ujala Circle · R.R. Estate · Gujarat 382210',
    },
  },

  gu: {
    nav: {
      about: 'અમારા વિશે',
      rooms: 'રૂમ્સ',
      services: 'સુવિધાઓ',
      gallery: 'ગેલેરી',
      contact: 'સંપર્ક',
      enquireNow: 'પૂછપરછ કરો',
      home: 'હોમ',
      aboutHotel: 'હોટેલ વિશે',
      amenities: 'સુવિધાઓ',
      experience: 'મહેમાન અનુભવ',
      nearby: 'નજીકના સ્થળો',
      location: 'સ્થાન અને નકશો',
      callLabel: 'કોલ કરો',
      whatsappEnquiry: 'WhatsApp પૂછપરછ',
      languageLabel: 'ભાષા પસંદ કરો',
      openMenu: 'મેનુ ખોલો',
      closeMenu: 'મેનુ બંધ કરો',
    },
    hero: {
      locationTag: 'સરખેજ, અમદાવાદ',
      roomsTag: 'AC અને Non-AC રૂમ્સ',
      ratingSuffix: 'Google રેટિંગ',
      headline: 'Hotel K Villa ખાતે શાંત આરામ અને આત્મીય આતિથ્ય',
      subtitle:
        'ઉજાલા સર્કલ, આર.આર. એસ્ટેટ, સરખેજ ખાતે આવેલી Hotel K Villa વ્યાવસાયિક અને પારિવારિક મુસાફરોનું સ્વચ્છ AC અને Non-AC રૂમ્સ, વિશ્વસનીય રિસેપ્શન સેવા અને સીધી બુકિંગ સહાય સાથે સ્વાગત કરે છે.',
      callCta: 'કોલ કરો',
      whatsappCta: 'WhatsApp પૂછપરછ',
      exploreRooms: 'રૂમ્સ જુઓ',
      address:
        'ઉજાલા સર્કલ, જયપુર ગોલ્ડન ટ્રાન્સપોર્ટ પાસે, આર.આર. એસ્ટેટ, સરખેજ, અમદાવાદ, ગુજરાત 382210, ભારત',
      frameLocation: 'ઉજાલા સર્કલ, સરખેજ',
    },
    about: {
      kicker: 'Hotel K Villa વિશે',
      headline: 'અમદાવાદમાં સુઘડ અને સંભાળપૂર્ણ આતિથ્યનું વિશ્વસનીય સરનામું',
      paragraph1:
        'સરખેજના આર.આર. એસ્ટેટમાં ઉજાલા સર્કલ પાસે આવેલી Hotel K Villa એવા મહેમાનો માટે શાંત અને સુવ્યવસ્થિત રોકાણ પૂરું પાડે છે જેઓ સ્વચ્છતા, સુવિધા અને સીધા વ્યક્તિગત સહયોગને મહત્વ આપે છે.',
      paragraph2:
        'આકર્ષક માર્બલ રિસેપ્શનથી લઈને શાંત અને સ્વચ્છ રૂમ્સ સુધી, દરેક રોકાણને અમારી ડેસ્ક ટીમનો સીધો સહકાર મળે છે—જે સરખેજ રોઝા, SG હાઇવે અને અમદાવાદના મુખ્ય વ્યાવસાયિક વિસ્તારોથી સરળતાથી જોડાયેલ છે.',
      verifiedLocationLabel: 'પ્રમાણિત સરનામું',
      shortAddress:
        'ઉજાલા સર્કલ, જયપુર ગોલ્ડન ટ્રાન્સપોર્ટ પાસે, આર.આર. એસ્ટેટ, સરખેજ, અમદાવાદ 382210',
      directDeskLabel: 'ડાયરેક્ટ ગેસ્ટ ડેસ્ક',
      googleRatingLabel: 'Google રેટિંગ',
      reviewsWord: 'રિવ્યુઝ',
      sendEnquiryCta: 'રોકાણની પૂછપરછ મોકલો',
      viewMapsCta: 'Google Maps પર જુઓ',
    },
    rooms: {
      kicker: 'રૂમ્સ અને આવાસ',
      headline: 'સુસજ્જ AC અને Non-AC ગેસ્ટ રૂમ્સ',
      subtitle:
        'નીચે અમારા રૂમ્સના વાસ્તવિક ફોટોગ્રાફ્સ જુઓ. રૂમ ભાડાં અને ઉપલબ્ધતાની પુષ્ટિ અમારા રિસેપ્શન ડેસ્ક દ્વારા સીધી કરવામાં આવે છે.',
      enquireBtn: 'પૂછપરછ કરો',
      whatsappBtn: 'WhatsApp',
      callDeskAria: 'આ રૂમ માટે ફોન કરો:',
      cards: [
        {
          id: 'ivory-champagne-wing',
          label: 'AC અને Non-AC વિકલ્પ · દ્રશ્ય ૧',
          title: 'શૈમ્પેઇન ટફ્ટેડ રૂમ',
          description:
            'ક્વિલ્ટેડ શૈમ્પેઇન હેડબોર્ડ, માર્બલ-ફિનિશ વોલ પેનલ, વોલ-માઉન્ટેડ ફ્લેટ-સ્ક્રીન ટીવી અને બેડસાઇડ ઇન્ટરકોમ સાથે સ્વચ્છ અને પ્રકાશમય ગેસ્ટ રૂમ.',
          angleLabels: ['ફ્રન્ટ વ્યૂ', 'ટીવી અને મિરર', 'સંપૂર્ણ રૂમ'],
          highlights: [
            'AC અને Non-AC બંને વિકલ્પોમાં ઉપલબ્ધ',
            'વોલ-માઉન્ટેડ ટીવી, અરીસો અને બેડસાઇડ ઇન્ટરકોમ',
            'પૂછપરછ પર સીધું ભાડું અને ઉપલબ્ધતાની પુષ્ટિ',
          ],
        },
        {
          id: 'emerald-wave-wing',
          label: 'AC અને Non-AC વિકલ્પ · દ્રશ્ય ૨',
          title: 'એમરાલ્ડ એક્સેન્ટ રૂમ',
          description:
            'એમરાલ્ડ ગ્રીન ફીચર વોલ, આધુનિક વેવ-ડિઝાઇન હેડબોર્ડ, LED ટ્રે સીલિંગ લાઇટિંગ અને સ્વચ્છ માર્બલ ફ્લોરિંગ સાથે આરામદાયક રોકાણ.',
          angleLabels: ['ફ્રન્ટ વ્યૂ', 'વિન્ડો વ્યૂ', 'મિરર અને ટીવી'],
          highlights: [
            'તાજા સફેદ લિનન અને આકર્ષક બેડ રનર',
            'LED સીલિંગ લાઇટિંગ અને સીલિંગ ફેન',
            'સીધો ફોન અને WhatsApp બુકિંગ સહયોગ',
          ],
        },
        {
          id: 'burgundy-heritage-wing',
          label: 'AC અને Non-AC વિકલ્પ · દ્રશ્ય ૩',
          title: 'બર્ગન્ડી ટફ્ટેડ રૂમ',
          description:
            'ડાયમંડ-ટફ્ટેડ બર્ગન્ડી હેડબોર્ડ, પેટર્ન વોલ પેનલ્સ, ડ્રેસિંગ મિરર અને સોનેરી પડદાવાળી બારી સાથે હૂંફાળો અને શાંત ગેસ્ટ રૂમ.',
          angleLabels: ['ફ્રન્ટ વ્યૂ', 'ટીવી અને મિરર', 'સંપૂર્ણ રૂમ'],
          highlights: [
            'માર્બલ-ફિનિશ બેડસાઇડ શેલ્ફ અને ઇન્ટરકોમ ફોન',
            'ગીઝર ગરમ પાણી સાથે અટેચ્ડ ટાઇલ્ડ બાથરૂમ',
            '+91 95589 86122 પર સીધી ડેસ્ક પુષ્ટિ',
          ],
        },
      ],
    },
    amenities: {
      kicker: 'આતિથ્ય અને સુવિધાઓ',
      headline: 'સરળ અને આરામદાયક રોકાણ માટે જરૂરી સુવિધાઓ',
      subtitle:
        'Hotel K Villa ખાતે દરેક સુવિધા શાંત આરામ, સ્પષ્ટ સંવાદ અને સરખેજમાં સરળ પહોંચ માટે ગોઠવાયેલી છે.',
      items: [
        {
          index: '01',
          title: 'AC અને Non-AC ગેસ્ટ રૂમ્સ',
          description:
            'તમારી પસંદગી અને જરૂરિયાત મુજબ AC અથવા Non-AC રૂમ પસંદ કરો; +91 95589 86122 પર રિસેપ્શન ડેસ્ક દ્વારા સીધી પુષ્ટિ મેળવો.',
        },
        {
          index: '02',
          title: 'રિસેપ્શન ડેસ્ક અને CCTV સુરક્ષા',
          description:
            'આગમન સહાય માટે સજ્જ માર્બલ રિસેપ્શન લાઉન્જ, ચોવીસ કલાક CCTV દેખરેખ અને ફાયર સેફ્ટી વ્યવસ્થા.',
        },
        {
          index: '03',
          title: 'ગીઝર સાથે અટેચ્ડ બાથરૂમ',
          description:
            'આધુનિક શાવર, વોશબેસિન અને ગરમ પાણી માટે અલગ વોટર હીટર ગીઝર સાથે સ્વચ્છ ટાઇલ્ડ ખાનગી બાથરૂમ.',
        },
        {
          index: '04',
          title: 'ટીવી, ઇન્ટરકોમ અને ઉજાલા સર્કલ કનેક્ટિવિટી',
          description:
            'દરેક રૂમમાં વોલ-માઉન્ટેડ ટીવી, અરીસો, સીલિંગ ફેન, LED લાઇટિંગ અને ઇન્ટરકોમ ફોન—સરખેજના ઉજાલા સર્કલથી માત્ર થોડી જ મિનિટોના અંતરે.',
        },
      ],
    },
    experience: {
      kicker: 'મહેમાન અનુભવ',
      headline: 'વિશ્વાસથી માપાયેલું અને શાંત આતિથ્યથી ઓળખાતું સ્થળ',
      body: 'સરખેજ–સાણંદ વિસ્તારની વ્યાવસાયિક મુલાકાત હોય, પારિવારિક પ્રસંગ હોય કે ઉજાલા સર્કલ પાસે મુસાફરીનો વિરામ—મહેમાનો Hotel K Villa પર સ્વચ્છતા, શાંત આરામ અને ઝડપી સેવા માટે વિશ્વાસ રાખે છે.',
      ratingHeading: 'પ્રમાણિત Google રેટિંગ',
      basedOnPrefix: 'Hotel K Villa, સરખેજ, અમદાવાદ માટે',
      basedOnSuffix: 'Google રિવ્યુઝ પર આધારિત.',
      viewReviewsLink: 'Google Maps પર હોટેલ અને રિવ્યુઝ જુઓ',
      speakDeskBtn: 'રિસેપ્શન ડેસ્ક સાથે વાત કરો',
      messageWhatsappBtn: 'WhatsApp પર મેસેજ કરો',
    },
    gallery: {
      kicker: 'ફોટો ગેલેરી',
      headline: 'Hotel K Villa નો સંપૂર્ણ દ્રશ્ય પ્રવાસ',
      categories: {
        all: 'બધા ફોટા',
        exteriorReception: 'બહારનું દ્રશ્ય અને રિસેપ્શન',
        guestRooms: 'ગેસ્ટ રૂમ્સ',
        bathDetails: 'બાથરૂમ અને વિગતો',
      },
      closePreview: 'ફોટો પ્રિવ્યૂ બંધ કરો',
      prevPhoto: 'પાછલો ફોટો',
      nextPhoto: 'આગળનો ફોટો',
      photos: {
        'hotel-exterior': {
          title: 'Hotel K. Villa બહારનું દ્રશ્ય',
          caption: 'સાંજના પ્રકાશમાં Hotel K. Villa નું સાઇનબોર્ડ અને આકર્ષક ઇમારતનું બહારનું દ્રશ્ય.',
        },
        'reception-desk': {
          title: 'માર્બલ રિસેપ્શન લાઉન્જ',
          caption: 'બેકલિટ માર્બલ ફ્રન્ટ ડેસ્ક, જિયોમેટ્રિક વોલ, CCTV મોનિટરિંગ અને કોવ લાઇટિંગ.',
        },
        'tan-front': {
          title: 'શૈમ્પેઇન રૂમ — ફ્રન્ટ વ્યૂ',
          caption: 'ગરમ શૈમ્પેઇન હેડબોર્ડ અને માર્બલ સાઇડ લેજ સાથે સુઘડ ડબલ બેડિંગ.',
        },
        'tan-side': {
          title: 'શૈમ્પેઇન રૂમ — ટીવી અને અરીસો',
          caption: 'ટેક્ષ્ચર્ડ માર્બલ પેનલ પર વોલ-માઉન્ટેડ ટીવી અને ડ્રેસિંગ મિરર.',
        },
        'tan-wide': {
          title: 'શૈમ્પેઇન રૂમ — વિશાળ દ્રશ્ય',
          caption: 'સ્વચ્છ ટાઇલ્ડ ફ્લોર, ફ્રેમ્ડ વોલ આર્ટ અને તેજસ્વી સીલિંગ લાઇટિંગ.',
        },
        'tan-cushions': {
          title: 'બેડિંગ અને બ્રોકેડ કુશન ડિટેલ',
          caption: 'ક્વિલ્ટેડ હેડબોર્ડ સાથે સ્વચ્છ સફેદ ચાદર અને ગોલ્ડ-ટોન કુશન.',
        },
        'emerald-front': {
          title: 'એમરાલ્ડ રૂમ — ફ્રન્ટ વ્યૂ',
          caption: 'તાજગીભરી એમરાલ્ડ વોલ સાથે સ્કલ્પ્ટેડ સ્લેટ-બ્લુ હેડબોર્ડ.',
        },
        'emerald-mirror': {
          title: 'એમરાલ્ડ રૂમ — મિરર અને ટીવી વોલ',
          caption: 'વિશાળ વેનિટી મિરર અને ડાર્ક સ્ટોન-પેટર્ન ટીવી પેનલ.',
        },
        'emerald-window': {
          title: 'એમરાલ્ડ રૂમ — બારીનું દ્રશ્ય',
          caption: 'પડદાવાળી બારી, સીલિંગ ફેન અને બેડસાઇડ ઇન્ટરકોમ સુવિધા.',
        },
        'burgundy-front': {
          title: 'બર્ગન્ડી રૂમ — ફ્રન્ટ વ્યૂ',
          caption: 'ડાયમંડ-ટફ્ટેડ બર્ગન્ડી હેડબોર્ડ અને સોનેરી પડદાવાળી બારી.',
        },
        'burgundy-side': {
          title: 'બર્ગન્ડી રૂમ — મીડિયા પેનલ',
          caption: 'બેડની સામે વોલ-માઉન્ટેડ ટેલિવિઝન અને માર્બલ-ફિનિશ શેલ્ફ.',
        },
        'burgundy-window': {
          title: 'બર્ગન્ડી રૂમ — સંપૂર્ણ લેઆઉટ',
          caption: 'બેડસાઇડ ટેલિફોન અને સ્વચ્છ ફ્લોરિંગ સાથે વિશાળ રૂમ રચના.',
        },
        'attached-bathroom': {
          title: 'અટેચ્ડ બાથરૂમ અને ગીઝર',
          caption: 'ગીઝર ગરમ પાણી, ઓવરહેડ શાવર અને વોશબેસિન સાથે સ્વચ્છ ખાનગી બાથરૂમ.',
        },
      },
    },
    attractions: {
      kicker: 'સરખેજ અને અમદાવાદ',
      headline: 'નજીકના જાણીતા સ્થળો અને મુખ્ય માર્ગો',
      subtitle:
        'ઉજાલા સર્કલ પાસે અનુકૂળ રીતે સ્થિત Hotel K Villa મહેમાનોને સરખેજના ઐતિહાસિક વારસા અને અમદાવાદના મુખ્ય વ્યાવસાયિક માર્ગો સાથે જોડે છે.',
      items: [
        {
          index: '01',
          name: 'સરખેજ રોઝા',
          area: 'સરખેજ હેરિટેજ વિસ્તાર',
          description:
            '૧૫મી સદીનું પ્રસિદ્ધ સ્થાપત્ય સંકુલ, જે તેની શાંત પથ્થરની જાળીઓ, મંડપો અને ઐતિહાસિક તળાવ માટે જાણીતું છે.',
        },
        {
          index: '02',
          name: 'ઉજાલા સર્કલ અને SG હાઇવે',
          area: 'સરખેજ મુખ્ય જંક્શન',
          description:
            'પશ્ચિમ અમદાવાદનું મહત્વપૂર્ણ જંક્શન, જે વ્યાવસાયિક કેન્દ્રો, કોર્પોરેટ ઓફિસો અને સરખેજ–ગાંધીનગર હાઇવેને સરળતાથી જોડે છે.',
        },
        {
          index: '03',
          name: 'સાણંદ ઇન્ડસ્ટ્રિયલ અને ઓટો કોરિડોર',
          area: 'પશ્ચિમ અમદાવાદ · સરખેજ–સાણંદ રોડ',
          description:
            'સરખેજ–સાણંદ હાઇવે સાથે સીધો જોડાણ માર્ગ, જે કોર્પોરેટ અધિકારીઓ, એન્જિનિયરિંગ કન્સલ્ટન્ટ્સ અને લોજિસ્ટિક્સ મુલાકાતીઓ માટે અનુકૂળ છે.',
        },
        {
          index: '04',
          name: 'સાબરમતી રિવરફ્રન્ટ',
          area: 'મધ્ય અમદાવાદ',
          description:
            'અમદાવાદના હૃદયમાં આવેલ વિશાળ નદીકિનારાના વોકવે, હરિયાળા બગીચાઓ અને સાંસ્કૃતિક સ્થળો.',
        },
        {
          index: '05',
          name: 'શહેરના મુખ્ય પરિવહન કેન્દ્રો',
          area: 'એરપોર્ટ અને રેલવે જોડાણ',
          description:
            'રિંગ રોડ અને મુખ્ય માર્ગો દ્વારા સરદાર વલ્લભભાઈ પટેલ આંતરરાષ્ટ્રીય એરપોર્ટ અને કાલુપુર રેલવે સ્ટેશન સુધી સરળ પહોંચ.',
        },
      ],
    },
    location: {
      kicker: 'સ્થાન અને માર્ગદર્શન',
      headline: 'ઉજાલા સર્કલ, સરખેજ ખાતે',
      addressLabel: 'હોટેલનું સરનામું',
      address:
        'ઉજાલા સર્કલ, જયપુર ગોલ્ડન ટ્રાન્સપોર્ટ પાસે, આર.આર. એસ્ટેટ, સરખેજ, અમદાવાદ, ગુજરાત 382210, ભારત',
      landmarkLabel: 'ઓળખ ચિહ્ન',
      landmarkText:
        'જયપુર ગોલ્ડન ટ્રાન્સપોર્ટ પાસે આર.આર. એસ્ટેટમાં, ઉજાલા સર્કલની નજીક—SG હાઇવે અને સરખેજ ચોકડીથી સીધી અને સરળ પહોંચ.',
      getDirections: 'દિશા નિર્દેશ મેળવો',
      copyAddress: 'સરનામું કોપી કરો',
      copiedAddress: 'સરનામું કોપી થયું',
    },
    contact: {
      kicker: 'સંપર્ક અને બુકિંગ ડેસ્ક',
      headline: 'Hotel K Villa સાથે સીધો સંપર્ક કરો',
      subtitle:
        'તાત્કાલિક રૂમ ભાડાં, ઉપલબ્ધતા અને રસ્તાના માર્ગદર્શન માટે અમારા રિસેપ્શન ડેસ્કનો ફોન અથવા WhatsApp દ્વારા સીધો સંપર્ક કરો.',
      telephoneLabel: 'ફોન નંબર',
      whatsappDeskLabel: 'WhatsApp ડેસ્ક',
      chatWhatsapp: 'WhatsApp પર ચેટ કરો',
      addressLabel: 'સરનામું',
      formTitle: 'રોકાણની પૂછપરછ મોકલો',
      requiredNote: '* નિશાનીવાળી વિગતો ફરજિયાત છે જેથી અમારી ટીમ ઝડપથી જવાબ આપી શકે.',
      nameLabel: 'પૂરું નામ *',
      namePlaceholder: 'તમારું પૂરું નામ',
      phoneLabel: 'ફોન / WhatsApp નંબર *',
      phonePlaceholder: '+91 98XXX XXXXX',
      emailLabel: 'ઈમેલ સરનામું (વૈકલ્પિક)',
      emailPlaceholder: 'name@example.com',
      topicLabel: 'પૂછપરછનો વિષય',
      topics: {
        availability: 'રોકાણ અને રૂમ ઉપલબ્ધતા',
        corporate: 'કોર્પોરેટ અને બિઝનેસ મુસાફરી',
        directions: 'સરનામું અને આગમન સહાય',
        general: 'સામાન્ય પૂછપરછ',
      },
      messageLabel: 'પસંદગીની તારીખ, મહેમાનો અને નોંધ *',
      messagePlaceholder: 'તમારી ચેક-ઇન તારીખ, મહેમાનોની સંખ્યા અથવા કોઈ પ્રશ્ન લખો...',
      submitBtn: 'પૂછપરછ સબમિટ કરો',
      orCallDirectly: 'અથવા સીધો કોલ કરો:',
      errors: {
        name: 'કૃપા કરીને તમારું પૂરું નામ દાખલ કરો (ઓછામાં ઓછા ૨ અક્ષર).',
        phone: 'કૃપા કરીને માન્ય ૧૦-અંકનો ફોન અથવા WhatsApp નંબર દાખલ કરો.',
        email: 'કૃપા કરીને માન્ય ઈમેલ દાખલ કરો અથવા ખાલી રાખો.',
        message: 'કૃપા કરીને તમારી પસંદગીની તારીખ અથવા પૂછપરછની વિગત લખો.',
      },
      success: {
        title: 'Hotel K Villa માટે તમારી પૂછપરછ તૈયાર છે',
        thankYouPrefix: 'આભાર,',
        thankYouSuffix:
          'તમારી વિગતો ચકાસાઈ ગઈ છે. ઝડપી જવાબ માટે આ પૂછપરછ સીધી WhatsApp પર મોકલો અથવા +91 95589 86122 પર કોલ કરો.',
        contactField: 'સંપર્ક:',
        topicField: 'વિષય:',
        messageField: 'સંદેશ:',
        sendWhatsappBtn: 'હવે WhatsApp પર મોકલો',
        callDeskBtn: 'ફ્રન્ટ ડેસ્ક પર કોલ કરો',
        newEnquiryBtn: 'નવી પૂછપરછ',
      },
      roomPrefillPrefix: 'હું આ રૂમની ઉપલબ્ધતા અને ભાડાં વિશે પૂછપરછ કરવા માંગુ છું:',
    },
    footer: {
      exploreHeading: 'વિભાગો',
      directDeskHeading: 'સીધો સંપર્ક',
      whatsappDesk: 'WhatsApp ડેસ્ક',
      directionsLink: 'Google Maps દિશા નિર્દેશ',
      copyrightSuffix: 'Hotel K Villa, સરખેજ, અમદાવાદ. સર્વ હક્ક અબાધિત.',
      subLocation: 'ઉજાલા સર્કલ · આર.આર. એસ્ટેટ · ગુજરાત 382210',
    },
  },

  hi: {
    nav: {
      about: 'हमारे बारे में',
      rooms: 'कमरे',
      services: 'सुविधाएं',
      gallery: 'गैलरी',
      contact: 'संपर्क',
      enquireNow: 'पूछताछ करें',
      home: 'होम',
      aboutHotel: 'होटल के बारे में',
      amenities: 'सुविधाएं',
      experience: 'अतिथि अनुभव',
      nearby: 'आसपास के स्थान',
      location: 'लोकेशन और मैप',
      callLabel: 'कॉल करें',
      whatsappEnquiry: 'WhatsApp पूछताछ',
      languageLabel: 'भाषा चुनें',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
    },
    hero: {
      locationTag: 'सरखेज, अहमदाबाद',
      roomsTag: 'AC और Non-AC कमरे',
      ratingSuffix: 'Google रेटिंग',
      headline: 'Hotel K Villa में शांत आराम और आत्मीय आतिथ्य',
      subtitle:
        'उजाला सर्कल, आर.आर. एस्टेट, सरखेज में स्थित Hotel K Villa व्यापारिक और पारिवारिक यात्रियों का स्वच्छ AC एवं Non-AC कमरों, समर्पित रिसेप्शन सेवा और सीधी बुकिंग सहायता के साथ स्वागत करता है।',
      callCta: 'कॉल करें',
      whatsappCta: 'WhatsApp पूछताछ',
      exploreRooms: 'कमरे देखें',
      address:
        'उजाला सर्कल, जयपुर गोल्डन ट्रांसपोर्ट के पास, आर.आर. एस्टेट, सरखेज, अहमदाबाद, गुजरात 382210, भारत',
      frameLocation: 'उजाला सर्कल, सरखेज',
    },
    about: {
      kicker: 'Hotel K Villa के बारे में',
      headline: 'अहमदाबाद में सुव्यवस्थित और आत्मीय आतिथ्य का विश्वसनीय ठिकाना',
      paragraph1:
        'सरखेज के आर.आर. एस्टेट में उजाला सर्कल के पास स्थित Hotel K Villa उन यात्रियों के लिए शांत और सुव्यवस्थित प्रवास प्रदान करता है जो स्वच्छता, सहजता और सीधे व्यक्तिगत सहयोग को प्राथमिकता देते हैं।',
      paragraph2:
        'आकर्षक मार्बल रिसेप्शन से लेकर शांत और स्वच्छ कमरों तक, प्रत्येक प्रवास को हमारे फ्रंट डेस्क की सीधी सहायता प्राप्त है—जो सरखेज रोज़ा, SG हाईवे और अहमदाबाद के प्रमुख व्यावसायिक क्षेत्रों से सहजता से जुड़ा है।',
      verifiedLocationLabel: 'सत्यापित पता',
      shortAddress:
        'उजाला सर्कल, जयपुर गोल्डन ट्रांसपोर्ट के पास, आर.आर. एस्टेट, सरखेज, अहमदाबाद 382210',
      directDeskLabel: 'डायरेक्ट गेस्ट डेस्क',
      googleRatingLabel: 'Google रेटिंग',
      reviewsWord: 'समीक्षाएं',
      sendEnquiryCta: 'प्रवास पूछताछ भेजें',
      viewMapsCta: 'Google Maps पर देखें',
    },
    rooms: {
      kicker: 'कमरे एवं आवास',
      headline: 'सुसज्जित AC एवं Non-AC अतिथि कक्ष',
      subtitle:
        'नीचे हमारे कमरों के वास्तविक दृश्य देखें। कमरे के किराये और उपलब्धता की पुष्टि सीधे हमारे रिसेप्शन डेस्क द्वारा की जाती है।',
      enquireBtn: 'पूछताछ करें',
      whatsappBtn: 'WhatsApp',
      callDeskAria: 'इस कमरे के लिए कॉल करें:',
      cards: [
        {
          id: 'ivory-champagne-wing',
          label: 'AC और Non-AC विकल्प · दृश्य I',
          title: 'शैम्पेन टफ्टेड कक्ष',
          description:
            'क्विल्टेड शैम्पेन हेडबोर्ड, मार्बल-फिनिश वॉल पैनल, वॉल-माउंटेड फ्लैट-स्क्रीन टीवी और बेडसाइड इंटरकॉम से सुसज्जित स्वच्छ एवं उज्ज्वल कक्ष।',
          angleLabels: ['फ्रंट व्यू', 'टीवी और मिरर', 'पूरा कमरा'],
          highlights: [
            'AC और Non-AC दोनों विकल्पों में उपलब्ध',
            'वॉल-माउंटेड टीवी, दर्पण और बेडसाइड इंटरकॉम',
            'पूछताछ पर किराया व उपलब्धता की सीधी पुष्टि',
          ],
        },
        {
          id: 'emerald-wave-wing',
          label: 'AC और Non-AC विकल्प · दृश्य II',
          title: 'एमराल्ड एक्सेंट कक्ष',
          description:
            'एमराल्ड ग्रीन फीचर वॉल, आधुनिक वेव-डिज़ाइन हेडबोर्ड, LED ट्रे सीलिंग लाइटिंग और स्वच्छ मार्बल फ्लोरिंग के साथ आरामदायक प्रवास।',
          angleLabels: ['फ्रंट व्यू', 'विंडो व्यू', 'मिरर और टीवी'],
          highlights: [
            'ताज़ा सफेद लिनन और आकर्षक बेड रनर',
            'LED सीलिंग लाइटिंग और सीलिंग फैन',
            'सीधे फोन और WhatsApp बुकिंग की सुविधा',
          ],
        },
        {
          id: 'burgundy-heritage-wing',
          label: 'AC और Non-AC विकल्प · दृश्य III',
          title: 'बरगंडी टफ्टेड कक्ष',
          description:
            'डायमंड-टफ्टेड बरगंडी हेडबोर्ड, पैटर्न वॉल पैनल, ड्रेसिंग मिरर और सुनहरे पर्दों वाली खिड़की के साथ शांत एवं सौम्य अतिथि कक्ष।',
          angleLabels: ['फ्रंट व्यू', 'टीवी और मिरर', 'पूरा कमरा'],
          highlights: [
            'मार्बल-फिनिश बेडसाइड शेल्फ और इंटरकॉम फोन',
            'गीज़र गर्म पानी के साथ अटैच्ड टाइल्ड बाथरूम',
            '+91 95589 86122 पर सीधी डेस्क पुष्टि',
          ],
        },
      ],
    },
    amenities: {
      kicker: 'आतिथ्य एवं अतिथि सेवाएं',
      headline: 'सुगम और आरामदायक प्रवास के लिए आवश्यक सुविधाएं',
      subtitle:
        'Hotel K Villa में प्रत्येक व्यवस्था शांत आराम, स्पष्ट संवाद और सरखेज में सहज पहुंच को ध्यान में रखकर की गई है।',
      items: [
        {
          index: '01',
          title: 'AC एवं Non-AC अतिथि कक्ष',
          description:
            'अपनी प्राथमिकता और आवश्यकता के अनुसार AC या Non-AC कमरे चुनें; +91 95589 86122 पर रिसेप्शन डेस्क से सीधी पुष्टि प्राप्त करें।',
        },
        {
          index: '02',
          title: 'रिसेप्शन डेस्क एवं CCTV सुरक्षा',
          description:
            'आगमन सहायता के लिए सुसज्जित मार्बल रिसेप्शन लाउंज, 24 घंटे CCTV निगरानी और अग्नि सुरक्षा प्रणाली।',
        },
        {
          index: '03',
          title: 'गीज़र के साथ अटैच्ड बाथरूम',
          description:
            'आधुनिक शॉवर, वॉशबेसिन और गर्म पानी के लिए अलग वॉटर हीटर गीज़र से युक्त स्वच्छ टाइल्ड निजी बाथरूम।',
        },
        {
          index: '04',
          title: 'टीवी, इंटरकॉम एवं उजाला सर्कल कनेक्टिविटी',
          description:
            'प्रत्येक कक्ष में वॉल-माउंटेड टेलीविज़न, दर्पण, सीलिंग फैन, LED लाइटिंग और बेडसाइड इंटरकॉम—सरखेज के उजाला सर्कल से कुछ ही मिनट की दूरी पर।',
        },
      ],
    },
    experience: {
      kicker: 'अतिथि अनुभव',
      headline: 'विश्वास से मापा गया, शांत आतिथ्य से परिभाषित',
      body: 'सरखेज–साणंद औद्योगिक क्षेत्र में व्यापारिक यात्रा हो, पारिवारिक समारोह हो या उजाला सर्कल से होकर विश्राम—अतिथि स्वच्छता, शांत आराम और त्वरित सेवा के लिए Hotel K Villa पर भरोसा करते हैं।',
      ratingHeading: 'सत्यापित Google रेटिंग',
      basedOnPrefix: 'Hotel K Villa, सरखेज, अहमदाबाद के लिए',
      basedOnSuffix: 'Google समीक्षाओं पर आधारित।',
      viewReviewsLink: 'Google Maps पर होटल और समीक्षाएं देखें',
      speakDeskBtn: 'फ्रंट डेस्क से बात करें',
      messageWhatsappBtn: 'WhatsApp पर संदेश भेजें',
    },
    gallery: {
      kicker: 'फोटो गैलरी',
      headline: 'Hotel K Villa का संपूर्ण दृश्य परिचय',
      categories: {
        all: 'सभी फोटो',
        exteriorReception: 'बाहरी दृश्य और रिसेप्शन',
        guestRooms: 'अतिथि कक्ष',
        bathDetails: 'बाथरूम और विवरण',
      },
      closePreview: 'फोटो प्रीव्यू बंद करें',
      prevPhoto: 'पिछला फोटो',
      nextPhoto: 'अगला फोटो',
      photos: {
        'hotel-exterior': {
          title: 'Hotel K. Villa बाहरी दृश्य',
          caption: 'संध्या प्रकाश में Hotel K. Villa का साइनबोर्ड और भव्य बाहरी स्वरूप।',
        },
        'reception-desk': {
          title: 'मार्बल रिसेप्शन लाउंज',
          caption: 'बैकलिट मार्बल फ्रंट डेस्क, ज्योमेट्रिक वॉल, CCTV निगरानी और कोव लाइटिंग।',
        },
        'tan-front': {
          title: 'शैम्पेन कक्ष — फ्रंट व्यू',
          caption: 'गर्म शैम्पेन हेडबोर्ड और मार्बल साइड लेज के साथ सुव्यवस्थित डबल बेड।',
        },
        'tan-side': {
          title: 'शैम्पेन कक्ष — टीवी और दर्पण',
          caption: 'टेक्सचर्ड मार्बल पैनल पर वॉल-माउंटेड टीवी और ड्रेसिंग मिरर।',
        },
        'tan-wide': {
          title: 'शैम्पेन कक्ष — विस्तृत दृश्य',
          caption: 'स्वच्छ टाइल्ड फर्श, फ्रेम्ड वॉल आर्ट और उज्ज्वल सीलिंग लाइटिंग।',
        },
        'tan-cushions': {
          title: 'बेडिंग और ब्रोकेड कुशन विवरण',
          caption: 'क्विल्टेड हेडबोर्ड के साथ स्वच्छ सफेद चादर और गोल्ड-टोन कुशन।',
        },
        'emerald-front': {
          title: 'एमराल्ड कक्ष — फ्रंट व्यू',
          caption: 'ताज़गीभरी एमराल्ड दीवार के साथ स्कल्प्टेड स्लेट-ब्लू हेडबोर्ड।',
        },
        'emerald-mirror': {
          title: 'एमराल्ड कक्ष — मिरर और टीवी वॉल',
          caption: 'विस्तृत वैनिटी मिरर और डार्क स्टोन-पैटर्न टीवी पैनल।',
        },
        'emerald-window': {
          title: 'एमराल्ड कक्ष — खिड़की दृश्य',
          caption: 'पर्दे वाली खिड़की, सीलिंग फैन और बेडसाइड इंटरकॉम सुविधा।',
        },
        'burgundy-front': {
          title: 'बरगंडी कक्ष — फ्रंट व्यू',
          caption: 'डायमंड-टफ्टेड बरगंडी हेडबोर्ड और सुनहरे पर्दों वाली खिड़की।',
        },
        'burgundy-side': {
          title: 'बरगंडी कक्ष — मीडिया पैनल',
          caption: 'बेड के सामने वॉल-माउंटेड टेलीविज़न और मार्बल-फिनिश शेल्फ।',
        },
        'burgundy-window': {
          title: 'बरगंडी कक्ष — पूर्ण लेआउट',
          caption: 'बेडसाइड टेलीफोन और स्वच्छ फर्श के साथ विस्तृत कक्ष विन्यास।',
        },
        'attached-bathroom': {
          title: 'अटैच्ड बाथरूम एवं गीज़र',
          caption: 'गीज़र गर्म पानी, ओवरहेड शॉवर और वॉशबेसिन के साथ स्वच्छ निजी बाथरूम।',
        },
      },
    },
    attractions: {
      kicker: 'सरखेज और अहमदाबाद',
      headline: 'आसपास के प्रमुख स्थल और मार्ग',
      subtitle:
        'उजाला सर्कल के पास सुविधाजनक रूप से स्थित Hotel K Villa अतिथियों को सरखेज की ऐतिहासिक धरोहर और अहमदाबाद के प्रमुख व्यावसायिक मार्गों से जोड़ता है।',
      items: [
        {
          index: '01',
          name: 'सरखेज रोज़ा',
          area: 'सरखेज हेरिटेज परिसर',
          description:
            '15वीं सदी का प्रसिद्ध स्थापत्य परिसर, जो अपनी शांत पत्थर की जालियों, मंडपों और ऐतिहासिक सरोवर के लिए जाना जाता है।',
        },
        {
          index: '02',
          name: 'उजाला सर्कल एवं SG हाईवे',
          area: 'सरखेज मुख्य जंक्शन',
          description:
            'पश्चिमी अहमदाबाद का प्रमुख चौराहा, जो व्यावसायिक केंद्रों, कॉर्पोरेट परिसरों और सरखेज–गांधीनगर हाईवे को सहजता से जोड़ता है।',
        },
        {
          index: '03',
          name: 'साणंद औद्योगिक एवं ऑटो कॉरिडोर',
          area: 'पश्चिम अहमदाबाद · सरखेज–साणंद रोड',
          description:
            'सरखेज–साणंद मार्ग के साथ सीधा हाईवे जुड़ाव, जो कॉर्पोरेट अधिकारियों, इंजीनियरिंग सलाहकारों और लॉजिस्टिक्स यात्रियों के लिए सुविधाजनक है।',
        },
        {
          index: '04',
          name: 'साबरमती रिवरफ्रंट',
          area: 'मध्य अहमदाबाद',
          description:
            'अहमदाबाद के केंद्र में स्थित विस्तृत नदी-तट सैरगाह, हरे-भरे उद्यान और सांस्कृतिक आयोजन स्थल।',
        },
        {
          index: '05',
          name: 'शहर के प्रमुख परिवहन केंद्र',
          area: 'एयरपोर्ट एवं रेलवे कनेक्टिविटी',
          description:
            'रिंग रोड मार्गों द्वारा सरदार वल्लभभाई पटेल अंतर्राष्ट्रीय हवाई अड्डे और अहमदाबाद जंक्शन (कालूपुर) रेलवे स्टेशन तक सुगम पहुंच।',
        },
      ],
    },
    location: {
      kicker: 'लोकेशन और आगमन',
      headline: 'उजाला सर्कल, सरखेज में स्थित',
      addressLabel: 'होटल का पता',
      address:
        'उजाला सर्कल, जयपुर गोल्डन ट्रांसपोर्ट के पास, आर.आर. एस्टेट, सरखेज, अहमदाबाद, गुजरात 382210, भारत',
      landmarkLabel: 'प्रमुख पहचान स्थल',
      landmarkText:
        'जयपुर गोल्डन ट्रांसपोर्ट के पास आर.आर. एस्टेट में, उजाला सर्कल के ठीक समीप—SG हाईवे और सरखेज चौराहे से सीधी और सरल पहुंच।',
      getDirections: 'दिशा-निर्देश प्राप्त करें',
      copyAddress: 'पता कॉपी करें',
      copiedAddress: 'पता कॉपी हो गया',
    },
    contact: {
      kicker: 'संपर्क और आरक्षण डेस्क',
      headline: 'Hotel K Villa से सीधे संपर्क करें',
      subtitle:
        'तुरंत कमरे के किराये, उपलब्धता और आगमन मार्गदर्शन के लिए हमारे रिसेप्शन डेस्क से फोन या WhatsApp द्वारा सीधे संपर्क करें।',
      telephoneLabel: 'टेलीफोन',
      whatsappDeskLabel: 'WhatsApp डेस्क',
      chatWhatsapp: 'WhatsApp पर चैट करें',
      addressLabel: 'पता',
      formTitle: 'प्रवास पूछताछ भेजें',
      requiredNote: '* चिह्नित जानकारी आवश्यक है ताकि हमारी टीम शीघ्र उत्तर दे सके।',
      nameLabel: 'पूरा नाम *',
      namePlaceholder: 'आपका पूरा नाम',
      phoneLabel: 'फोन / WhatsApp नंबर *',
      phonePlaceholder: '+91 98XXX XXXXX',
      emailLabel: 'ईमेल पता (वैकल्पिक)',
      emailPlaceholder: 'name@example.com',
      topicLabel: 'पूछताछ का विषय',
      topics: {
        availability: 'प्रवास और कमरों की उपलब्धता',
        corporate: 'कॉर्पोरेट एवं व्यापारिक यात्रा',
        directions: 'रास्ता और आगमन सहायता',
        general: 'सामान्य पूछताछ',
      },
      messageLabel: 'पसंदीदा तिथियां, अतिथि और संदेश *',
      messagePlaceholder: 'अपनी चेक-इन तिथियां, अतिथियों की संख्या या कोई प्रश्न लिखें...',
      submitBtn: 'पूछताछ सबमिट करें',
      orCallDirectly: 'या सीधे कॉल करें:',
      errors: {
        name: 'कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।',
        phone: 'कृपया एक मान्य 10-अंकीय फोन या WhatsApp नंबर दर्ज करें।',
        email: 'कृपया मान्य ईमेल पता दर्ज करें या इसे खाली छोड़ दें।',
        message: 'कृपया अपनी पसंदीदा तिथियां या पूछताछ का विवरण लिखें।',
      },
      success: {
        title: 'Hotel K Villa के लिए आपकी पूछताछ तैयार है',
        thankYouPrefix: 'धन्यवाद,',
        thankYouSuffix:
          'आपका विवरण सत्यापित हो गया है। त्वरित उत्तर के लिए यह पूछताछ सीधे WhatsApp पर भेजें या +91 95589 86122 पर कॉल करें।',
        contactField: 'संपर्क:',
        topicField: 'विषय:',
        messageField: 'संदेश:',
        sendWhatsappBtn: 'अभी WhatsApp पर भेजें',
        callDeskBtn: 'फ्रंट डेस्क को कॉल करें',
        newEnquiryBtn: 'नई पूछताछ',
      },
      roomPrefillPrefix: 'मैं इस कमरे की उपलब्धता और किराये के बारे में पूछताछ करना चाहता हूँ:',
    },
    footer: {
      exploreHeading: 'विभाग',
      directDeskHeading: 'सीधा संपर्क',
      whatsappDesk: 'WhatsApp डेस्क',
      directionsLink: 'Google Maps दिशा-निर्देश',
      copyrightSuffix: 'Hotel K Villa, सरखेज, अहमदाबाद। सर्वाधिकार सुरक्षित।',
      subLocation: 'उजाला सर्कल · आर.आर. एस्टेट · गुजरात 382210',
    },
  },
};
