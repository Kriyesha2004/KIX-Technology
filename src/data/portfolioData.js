const BASE_URL = import.meta.env.BASE_URL || '/';
const asset = (relPath) => `${BASE_URL}${relPath.replace(/^\/+/, '')}`;

export const SITE_META = {
  brandName: 'KIX',
  companyName: 'KIX Tech (Pvt) Ltd',
  companyUpper: 'KIX TECH (PVT) LTD',
  subtitle: 'TECHNOLOGY & LIFESTYLE',
  countryLabel: 'Technology & Lifestyle | Sri Lanka',
  portfolioLabel: 'Corporate Portfolio 2026/27',
  tagline: 'QUALITY FOR EVERY HOME.',
  subTagline: 'Better Products. Better Living.',
  locationLine: 'KIX TECH (PVT) LTD · MINUWANGODA, SRI LANKA',
  address: '12/B Siriwardhana Mawatha,\nMinuwangoda, Sri Lanka.',
  phoneDisplay: '+94 77 757 9402',
  whatsappUrl: 'https://wa.me/94777579402',
  websiteDisplay: 'www.kix.lk',
  websiteUrl: 'https://www.kix.lk',
};

export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
    sectionIds: ['home'],
  },
  {
    id: 'about',
    label: 'About Us',
    href: '#about',
    sectionIds: ['about'],
    children: [
      { label: 'Who We Are', href: '#about' },
      { label: 'Portfolio Overview', href: '#portfolio-contents' },
    ],
  },
  {
    id: 'people',
    label: 'Our People',
    href: '#people',
    sectionIds: ['people', 'leadership', 'team', 'brand-models'],
    children: [
      { label: 'Founder & Leadership', href: '#leadership' },
      { label: 'Our Team', href: '#team' },
      { label: 'Brand Models', href: '#brand-models' },
    ],
  },
  {
    id: 'journey',
    label: 'Our Journey',
    href: '#journey',
    sectionIds: ['journey', 'showroom'],
    children: [
      { label: 'I Cafe to KIX', href: '#journey' },
      { label: 'Inside Our Showroom', href: '#showroom' },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    href: '#customers',
    sectionIds: ['customers', 'customers-icafe', 'customers-kix', 'testimonials'],
    children: [
      { label: 'Happy Customers – I Cafe', href: '#customers-icafe' },
      { label: 'Happy Customers – KIX', href: '#customers-kix' },
      { label: 'Customer Testimonials', href: '#testimonials' },
    ],
  },
  {
    id: 'partnerships',
    label: 'Partnerships',
    href: '#partnerships',
    sectionIds: ['partnerships', 'laptop-range', 'working-together'],
    children: [
      { label: 'BOSSTECH Business Relationship', href: '#partnerships' },
      { label: 'Laptop Range', href: '#laptop-range' },
      { label: 'Working Together', href: '#working-together' },
    ],
  },
  {
    id: 'divisions',
    label: 'Divisions',
    href: '#technology',
    sectionIds: ['technology', 'product-range', 'lifestyle', 'digital'],
    children: [
      { label: 'Technology Division', href: '#technology' },
      { label: 'Product Range', href: '#product-range' },
      { label: 'Lifestyle Division', href: '#lifestyle' },
      { label: 'Digital Presence', href: '#digital' },
    ],
  },
  {
    id: 'community',
    label: 'Community',
    href: '#community',
    sectionIds: ['community', 'sports-sponsorship', 'local-cricket', 'education'],
    children: [
      { label: 'Sports Sponsorship', href: '#sports-sponsorship' },
      { label: 'Local Cricket', href: '#local-cricket' },
      { label: 'Education', href: '#education' },
    ],
  },
  {
    id: 'vision',
    label: 'Our Vision',
    href: '#vision',
    sectionIds: ['vision'],
    children: [{ label: 'Future Vision', href: '#vision' }],
  },
];

export const HERO_DATA = {
  image: asset('assets/hero/kix-showroom-hero.jpg'),
  imageAlt: 'Inside the KIX Tech showroom in Minuwangoda, Sri Lanka',
  kicker: 'TECHNOLOGY & LIFESTYLE | SRI LANKA',
  portfolioBadge: 'Corporate Portfolio 2026/27',
  headline: 'QUALITY FOR EVERY HOME.',
  subheadline: 'Better Products. Better Living.',
  footerLocation: 'KIX TECH (PVT) LTD · MINUWANGODA, SRI LANKA',
  primaryCta: { label: 'Explore Our Portfolio', href: '#about' },
  secondaryCta: { label: 'Contact Us', href: '#contact' },
};

export const ABOUT_DATA = {
  eyebrow: 'WHO WE ARE',
  title: 'Technology and lifestyle, chosen with care.',
  paragraphs: [
    'KIX Tech (Pvt) Ltd is a technology and lifestyle retailer based in Minuwangoda, Sri Lanka. What began as a small shop called I Cafe has grown into a modern showroom serving customers with the products they rely on every day.',
    'We bring together smartphones, laptops, audio, charging, drones, gadgets and accessories from brands customers know, alongside a growing lifestyle range. Every product is selected for quality, and every customer is served with honest advice and real after-sales care.',
  ],
  values: [
    {
      title: 'Quality',
      description: 'Products chosen for reliability, not just price.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Trust',
      description: 'Honest advice and dependable after-sales care.',
      icon: 'Handshake',
    },
    {
      title: 'Everything in One Place',
      description: 'Technology and lifestyle under one roof.',
      icon: 'Layers',
    },
  ],
  contentsTitle: 'CONTENTS',
  contents: [
    { num: '01', title: 'Founder & Leadership', page: '03', href: '#people' },
    { num: '02', title: 'Our Journey — I Cafe to KIX', page: '06', href: '#journey' },
    { num: '03', title: 'Happy Customers', page: '08', href: '#customers' },
    { num: '04', title: 'Customer Testimonials', page: '10', href: '#testimonials' },
    { num: '05', title: 'BOSSTECH Business Relationship', page: '11', href: '#partnerships' },
    { num: '06', title: 'Technology Division', page: '15', href: '#technology' },
    { num: '07', title: 'Lifestyle Division', page: '17', href: '#lifestyle' },
    { num: '08', title: 'Digital Presence', page: '18', href: '#digital' },
    { num: '09', title: 'Community: Sports & Education', page: '19', href: '#community' },
    { num: '10', title: 'Future Vision', page: '22', href: '#vision' },
  ],
};

export const PEOPLE_DATA = {
  sectionNumber: '01',
  eyebrow: 'THE PEOPLE BEHIND KIX',
  title: 'Founder & Leadership',
  intro: [
    'KIX is led by a small, hands-on team that knows the business from the shop floor up.',
    'Our founders set the direction, standards and supplier relationships. Our store, admin and content team turn that into the everyday experience customers see in the showroom and online.',
  ],
  founders: [
    {
      name: 'Sajath Mohamed',
      role: 'FOUNDER & CEO',
      image: asset('assets/leadership/sajath-mohamed.jpg'),
      alt: 'Sajath Mohamed, Founder & CEO of KIX Tech (Pvt) Ltd',
    },
    {
      name: 'Tharusha Karunarathne',
      role: 'CO-FOUNDER',
      image: asset('assets/leadership/tharusha-karunarathne.jpg'),
      alt: 'Tharusha Karunarathne, Co-Founder of KIX Tech (Pvt) Ltd',
    },
  ],
  teamLabel: 'LEADERSHIP',
  teamTitle: 'Our Team',
  team: [
    {
      name: 'Shehan Prasanga',
      role: 'STORE MANAGER',
      image: asset('assets/team/shehan-prasanga.jpg'),
      alt: 'Shehan Prasanga, Store Manager at KIX',
    },
    {
      name: 'Sachini',
      role: 'ADMIN, WEBSITE & SOCIAL MEDIA MANAGER',
      note: 'Illustrative portrait (AI-generated)',
      image: asset('assets/team/sachini.jpg'),
      alt: 'Sachini, Admin, Website & Social Media Manager at KIX',
    },
    {
      name: 'Isuru',
      role: 'CONTENT CREATOR · VIDEO, REELS & TIKTOK',
      image: asset('assets/team/isuru.jpg'),
      alt: 'Isuru, Content Creator for Video, Reels & TikTok at KIX',
    },
  ],
  modelsEyebrow: 'OUR CREATIVE TEAM',
  modelsTitle: 'Brand Models',
  modelsIntro: [
    'Our brand models bring KIX products to life in our product photography and campaigns.',
    'Maheshi and Krishan model KIX products in our photos, with Krishan featuring our lifestyle range.',
  ],
  models: [
    {
      name: 'Maheshi',
      role: 'BRAND MODEL',
      image: asset('assets/brand-models/maheshi.jpg'),
      alt: 'Maheshi, Brand Model for KIX',
    },
    {
      name: 'Krishan Sachintha',
      role: 'LIFESTYLE BRAND MODEL',
      image: asset('assets/brand-models/krishan-sachinda.jpg'),
      alt: 'Krishan Sachintha, Lifestyle Brand Model for KIX',
    },
  ],
};

export const JOURNEY_DATA = {
  sectionNumber: '02',
  eyebrow: 'BRAND EVOLUTION',
  title: 'Our Journey – I Cafe to KIX',
  subTitle: 'From a small shop to a modern showroom.',
  milestones: [
    {
      step: '01',
      title: 'The Beginning',
      description:
        'Years of hard work in Dubai, walking shop to shop and learning the trade from the ground up.',
    },
    {
      step: '02',
      title: 'I Cafe',
      description:
        'Our first shop: a small store for mobile phones and accessories, built on personal service.',
    },
    {
      step: '03',
      title: 'KIX Tech (Pvt) Ltd',
      description:
        'A new name and a modern showroom in Minuwangoda, with a wider technology range.',
    },
    {
      step: '04',
      title: '2026/27',
      description: 'KIX — Technology & Lifestyle. Quality for every home.',
    },
  ],
  comparison: [
    {
      tag: 'THEN',
      caption: 'Then — the original I Cafe store',
      image: asset('assets/showroom/icafe-original-store.jpg'),
      alt: 'The original I Cafe mobile phones and accessories store',
    },
    {
      tag: 'NOW',
      caption: 'Now — the KIX Tech showroom, Minuwangoda',
      image: asset('assets/showroom/kix-storefront-minuwangoda.jpg'),
      alt: 'The KIX Tech (Pvt) Ltd showroom storefront in Minuwangoda',
    },
  ],
  showroom: {
    eyebrow: '02 · OUR JOURNEY',
    title: 'From a small shop to a modern showroom.',
    description:
      'The move from I Cafe to KIX brought a premium showroom, a wider product range and a clear brand built around one promise: quality for every home.',
    image: asset('assets/showroom/kix-showroom-interior.jpg'),
    imageCaption: 'Inside the KIX showroom, Minuwangoda',
    imageAlt: 'Inside the KIX showroom in Minuwangoda with track lighting and product tables',
    features: [
      {
        title: 'Lighting',
        description: 'Track spotlights over every display.',
        icon: 'Lightbulb',
      },
      {
        title: 'Open Displays',
        description: 'Wall shelving for accessories, audio and charging.',
        icon: 'LayoutGrid',
      },
      {
        title: 'Hands-on Table',
        description: 'Laptops, tablets and gadgets to try before buying.',
        icon: 'Laptop',
      },
      {
        title: 'Point of Sale',
        description: 'A dedicated counter for every sale.',
        icon: 'Receipt',
      },
    ],
  },
};

export const CUSTOMERS_DATA = {
  sectionNumber: '03',
  icafe: {
    eyebrow: 'WHERE IT BEGAN · I CAFE',
    title: 'Happy Customers – I Cafe',
    description:
      'Long before KIX, our I Cafe store served customers with the same personal care. Every face here is a real I Cafe customer.',
    photos: Array.from({ length: 24 }, (_, idx) => {
      const n = String(idx + 1).padStart(2, '0');
      return {
        id: `icafe-${n}`,
        src: asset(`assets/customers/icafe/icafe-customer-${n}.jpg`),
        alt: `Happy customer at the original I Cafe store (#${idx + 1})`,
        caption: `I Cafe Customer · Moment ${idx + 1} of 24`,
      };
    }),
  },
  kix: {
    eyebrow: 'TODAY · KIX SHOWROOM',
    title: 'Happy Customers – KIX',
    description:
      'Every photograph is a real KIX customer, captured in our Minuwangoda showroom.',
    photos: Array.from({ length: 25 }, (_, idx) => {
      const n = String(idx + 1).padStart(2, '0');
      return {
        id: `kix-${n}`,
        src: asset(`assets/customers/kix/kix-customer-${n}.jpg`),
        alt: `Happy customer at the KIX Minuwangoda showroom (#${idx + 1})`,
        caption: `KIX Showroom Customer · Moment ${idx + 1} of 25`,
      };
    }),
  },
};

export const TESTIMONIALS_DATA = {
  sectionNumber: '04',
  eyebrow: 'IN THEIR OWN WORDS',
  title: 'Customer Testimonials',
  subtitle: 'Original customer feedback, shown as supplied.',
  items: [
    {
      name: 'Dananjaya Mendies',
      role: 'Customer',
      image: asset('assets/testimonials/testimonial-dananjaya-mendies.jpg'),
      alt: 'Customer testimonial graphic from Dananjaya Mendies praising KIX TECH for 4K sports camera purchase and 10/10 service',
    },
    {
      name: 'Dammika Wijerathne',
      role: 'Customer',
      image: asset('assets/testimonials/testimonial-dammika-wijerathne.jpg'),
      alt: 'Customer testimonial graphic from Dammika Wijerathne praising customer care at KIX TECH',
    },
    {
      name: 'Hasinda Iroshan',
      role: 'Customer',
      image: asset('assets/testimonials/testimonial-hasinda-iroshan.jpg'),
      alt: 'Customer testimonial graphic from Hasinda Iroshan recommending KIX TECH for premium-quality tech gadgets',
    },
  ],
};

export const PARTNERSHIPS_DATA = {
  sectionNumber: '05',
  eyebrow: 'LAPTOP SUPPLY & SOURCING',
  title: 'BOSSTECH Business Relationship',
  description: [
    'KIX works with BOSSTECH for the supply and sourcing of laptops.',
    'This relationship gives our customers access to a dependable range of business-grade laptops from brands including Dell and HP, displayed and sold through the KIX showroom.',
  ],
  logoImage: {
    src: asset('assets/bosstech/bosstech-logo.jpg'),
    alt: 'BOSSTECH signage and brand identity',
    caption: 'BOSSTECH — Laptop supply & sourcing partner',
  },
  showroomImage: {
    src: asset('assets/bosstech/bosstech-kix-showroom-display.jpg'),
    alt: 'Laptops, phones and accessories on display at the KIX showroom',
    caption: 'Laptops, phones and accessories on display at the KIX showroom',
  },
  laptopRange: {
    eyebrow: 'BOSSTECH · SUPPLY',
    title: 'Laptop Range',
    description:
      'Business-grade laptops from brands including Dell and HP, sourced through BOSSTECH and ready for inspection and sale.',
    items: [
      {
        title: 'HP laptop stock',
        image: asset('assets/bosstech/hp-laptop-stock.jpg'),
        alt: 'Rows of business-grade HP laptop stock sourced through BOSSTECH',
      },
      {
        title: 'Dell laptop stock',
        image: asset('assets/bosstech/dell-laptop-stock.jpg'),
        alt: 'Business-grade Dell laptop stock packed and ready for inspection',
      },
    ],
  },
  workingTogether: {
    eyebrow: 'BOSSTECH · COLLABORATION',
    title: 'Working Together',
    leadDescription: 'The KIX and BOSSTECH teams together.',
    leadImage: {
      src: asset('assets/bosstech/kix-bosstech-team.jpg'),
      caption: 'The KIX team with BOSSTECH',
      alt: 'The KIX team standing together with BOSSTECH Sri Lanka',
    },
    subDescription:
      'Regular meetings and visits keep our laptop sourcing close and personal.',
    gallery: [
      {
        src: asset('assets/bosstech/bosstech-office-meeting.jpg'),
        caption: 'A meeting at the BOSSTECH Sri Lanka office',
        alt: 'A meeting at the BOSSTECH Sri Lanka office',
      },
      {
        src: asset('assets/bosstech/bosstech-reviewing-products.jpg'),
        caption: 'Reviewing products together',
        alt: 'Reviewing KIX portfolio and products together at BOSSTECH',
      },
      {
        src: asset('assets/bosstech/bosstech-team-visit.jpg'),
        caption: 'With the BOSSTECH team',
        alt: 'KIX representatives with the BOSSTECH team',
      },
    ],
  },
};

export const TECHNOLOGY_DATA = {
  sectionNumber: '06',
  eyebrow: 'SMART TECHNOLOGY FOR EVERYDAY LIFE',
  title: 'Technology Division',
  subtitle: 'Smart Technology for Everyday Life.',
  banner: {
    src: asset('assets/technology/kix-showroom-banner.jpg'),
    caption: 'Inside the KIX showroom',
    alt: 'Panoramic view inside the KIX Tech showroom displaying DJI Neo drone, laptops, and headphones',
  },
  categories: [
    {
      title: 'Smartphones',
      description: 'Latest phones and essentials.',
      icon: 'Smartphone',
    },
    {
      title: 'Laptops',
      description: 'Business and everyday computing.',
      icon: 'Laptop',
    },
    {
      title: 'Audio',
      description: 'Headphones and speakers.',
      icon: 'Headphones',
    },
    {
      title: 'Charging',
      description: 'Power banks, adapters and cables.',
      icon: 'BatteryCharging',
    },
    {
      title: 'Drones & Cameras',
      description: 'Creator and hobby technology.',
      icon: 'Camera',
    },
    {
      title: 'Gadgets & Accessories',
      description: 'Mounts, wearables and more.',
      icon: 'Watch',
    },
  ],
  productRange: {
    eyebrow: 'PRODUCT RANGE',
    title: 'Technology Division Displays',
    description:
      'From drones to everyday charging, every product is displayed so customers can see it before they buy.',
    gallery: [
      {
        src: asset('assets/technology/drones-creator-tech.jpg'),
        caption: 'Drones and creator tech',
        alt: 'DJI Neo drone and creator tech displayed inside KIX showroom',
      },
      {
        src: asset('assets/technology/audio-charging-mounts.jpg'),
        caption: 'Audio, charging and mounts',
        alt: 'JBL, Soundcore audio, power banks, and Promate car mounts on wall shelving',
      },
      {
        src: asset('assets/technology/kix-product-display.jpg'),
        caption: 'Product display at the KIX showroom',
        alt: 'Showroom wall display of smartphones, headphones, charging gear, and KIX branding',
      },
    ],
  },
};

export const LIFESTYLE_DATA = {
  sectionNumber: '07',
  eyebrow: 'LIFESTYLE DIVISION',
  title: 'Better products for better living — beyond technology.',
  description:
    'Our lifestyle range extends the KIX promise of quality into fragrance, watches and products for the home, chosen with the same care as our technology.',
  categories: [
    {
      num: '01',
      title: 'Fragrances',
      description: 'Perfumes and fragrances for every occasion.',
      icon: 'Sparkles',
    },
    {
      num: '02',
      title: 'Watches',
      description: 'Classic and smart watches.',
      icon: 'Watch',
    },
    {
      num: '03',
      title: 'Home',
      description: 'Home appliances, including the Yesido range.',
      icon: 'Home',
    },
    {
      num: '04',
      title: 'Lifestyle Accessories',
      description: 'Everyday essentials, selected for quality.',
      icon: 'ShoppingBag',
    },
  ],
};

export const DIGITAL_DATA = {
  sectionNumber: '08',
  eyebrow: '08 · DIGITAL PRESENCE',
  title: 'OUR WEBSITE IS LIVE.',
  subtitle: 'Original tech for every Sri Lankan, now online at www.kix.lk.',
  image: {
    src: asset('assets/digital/website-live-promo.jpg'),
    alt: 'KIX Tech website www.kix.lk live on a laptop inside the showroom',
  },
  channels: [
    {
      label: 'WEBSITE',
      value: 'www.kix.lk',
      description: 'Browse products and order online.',
      href: 'https://www.kix.lk',
      icon: 'Globe',
      external: true,
    },
    {
      label: 'SOCIAL MEDIA',
      value: 'KIX Tech',
      description: 'Original reels, launches and customer moments, created in-house.',
      icon: 'Clapperboard',
    },
    {
      label: 'WHATSAPP',
      value: '+94 77 757 9402',
      description: 'Quick product enquiries and order support.',
      href: 'https://wa.me/94777579402',
      icon: 'MessageCircle',
      external: true,
    },
  ],
};

export const COMMUNITY_DATA = {
  sectionNumber: '09',
  eyebrow: 'COMMUNITY',
  title: 'Sports & Education',
  sports: {
    eyebrow: '09 · COMMUNITY · SPORTS SPONSORSHIP',
    title: 'Supporting Sri Lankan Sporting Excellence.',
    paragraphs: [
      "KIX and BOSSTECH are the overall sponsors of Aashiq Nazeer, Sri Lanka's international Muay Thai champion.",
      "Our support covers his matches, nutrition and preparation. In June 2026, Aashiq won Sri Lanka's first-ever gold medal at the WBC Muaythai World Championship in Bangkok, Thailand, in the Senior 57kg category.",
    ],
    photos: [
      {
        src: asset('assets/community/aashiq-nazeer-portrait.jpg'),
        caption: 'Aashiq Nazeer',
        alt: 'Aashiq Nazeer, Sri Lankan international Muay Thai champion',
      },
      {
        src: asset('assets/community/aashiq-nazeer-wbc-gold-2026.jpg'),
        caption: 'First-ever WBC Muaythai World Championship gold for Sri Lanka, 2026',
        alt: 'Aashiq Nazeer winning Sri Lanka first-ever gold at WBC Muay Thai World Championship 2026 in Bangkok',
      },
      {
        src: asset('assets/community/kix-sponsorship-announcement.jpg'),
        caption: 'KIX sponsorship announcement',
        alt: 'KIX Official Technology Partner sponsorship announcement for Aashiq Nazeer',
      },
    ],
  },
  cricket: {
    eyebrow: '09 · COMMUNITY · LOCAL CRICKET',
    title: 'Local Cricket',
    paragraphs: [
      'KIX supported the Lucky Mart Indoor Cricket Tournament, Season 01, 2026, with gifts for players and award winners.',
      'Our Store Manager, Shehan Prasanga, presented awards on behalf of KIX at Sports Zone.',
    ],
    photos: [
      {
        src: asset('assets/community/cricket-tournament-teams.jpg'),
        caption: 'Teams at the Lucky Mart Indoor Cricket Tournament',
        alt: 'Teams gathered at Sports Zone for the Lucky Mart Indoor Cricket Tournament Season 01 2026',
      },
      {
        src: asset('assets/community/cricket-best-bowler-award.jpg'),
        caption: 'Presenting the Best Bowler award',
        alt: 'Store Manager Shehan Prasanga presenting the Best Bowler trophy on behalf of KIX',
      },
      {
        src: asset('assets/community/cricket-kix-player-gifts.jpg'),
        caption: 'KIX gifts for the players',
        alt: 'Shehan Prasanga presenting KIX gift bag and award to a tournament player',
      },
      {
        src: asset('assets/community/cricket-tournament-awards.jpg'),
        caption: 'Tournament awards, Season 01, 2026',
        alt: 'Trophies for the Lucky Mart Indoor Cricket Tournament Season 01 2026',
      },
    ],
  },
  education: {
    eyebrow: '09 · COMMUNITY · EDUCATION',
    title: 'Education',
    paragraphs: [
      'KIX rewarded A/L students for their exam achievements at the ECON class\'s "Last Day 2026 A/L" event at ICON.',
      'Founder & CEO Sajath Mohamed presented KIX gift packs and prizes to the top performers of the 2026 Economics Target Paper Series.',
    ],
    credit: 'Last Day 2026 A/L · ECON, ICON. Photography: Buwana Yasas Photography.',
    photos: [
      {
        src: asset('assets/education/education-award-presentation.jpg'),
        caption: 'Founder & CEO Sajath Mohamed presenting KIX gift packs and prizes',
        alt: 'Sajath Mohamed presenting a KIX gift pack and prize to a top Economics student at Last Day 2026 A/L',
      },
      {
        src: asset('assets/education/education-event-guests.jpg'),
        caption: 'KIX leadership at the Last Day 2026 A/L event at ICON',
        alt: 'KIX team and guest educator seated at the Last Day 2026 A/L event at ICON',
      },
      {
        src: asset('assets/education/education-gift-table.jpg'),
        caption: 'Prizes, KIX gift packs and medals prepared for top performers',
        alt: 'Table of KIX gift bags, tablets, prizes, and medals at ICON',
      },
      {
        src: asset('assets/education/education-kix-bags-medals.jpg'),
        caption: 'KIX gift bags and 2026 Economics Target Paper Series medals',
        alt: 'Close-up of KIX Minuwangoda gift bags alongside 2026 Economics Target Paper Series medals',
      },
    ],
  },
};

export const VISION_DATA = {
  sectionNumber: '10',
  eyebrow: '10 · FUTURE VISION',
  title: 'QUALITY FOR EVERY HOME.',
  description:
    'Our aim for 2026/27 is to make KIX the trusted name in Sri Lanka for technology and lifestyle products: one place where every home can find what it needs, with confidence.',
  pillars: [
    {
      num: '01',
      title: 'Grow Both Divisions',
      description: 'Broaden our technology range and build out the lifestyle division.',
    },
    {
      num: '02',
      title: 'Products for the Home',
      description: 'Expand into home appliances and everyday lifestyle products.',
    },
    {
      num: '03',
      title: 'Stronger Supply Relationships',
      description: 'Keep working closely with suppliers for reliable, genuine stock.',
    },
    {
      num: '04',
      title: 'Digital Growth',
      description: 'Make it easier to discover and buy from KIX online.',
    },
    {
      num: '05',
      title: 'Service First',
      description: 'Keep personal service and after-sales care at the heart of KIX.',
    },
    {
      num: '06',
      title: 'Give Back',
      description: 'Keep supporting local sport and education in our community.',
    },
  ],
};
