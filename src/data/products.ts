export interface ProductSize {
  label: string;   // e.g. 'Small', 'Medium', 'Large'
  volume: string;  // e.g. '500ml', '1 Liter', '1.5 Liters'
  price: number;
  originalPrice?: number;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'Tile Cleaners' | 'Toilet & Washroom' | 'Bundles & Bulk Packs';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  features: string[];
  caution: string;
  inStock: boolean;
  size: string;
  isFlagship?: boolean;
  /** Optional multi-size variants — when present, user must pick a size */
  sizes?: ProductSize[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'omasok-tile-pink-multipurpose',
    name: 'OMASOK Tiles Wash Multipurpose Cleaner',
    subtitle: 'Premium Pink Formula for All Surface Shines — Available in 3 Sizes',
    category: 'Tile Cleaners',
    price: 2000,
    originalPrice: 2500,
    rating: 4.9,
    reviewsCount: 142,
    image: '/images/omasok-tiles-wash-multipurpose-small.png',
    badge: 'Best Seller',
    badgeColor: 'bg-pink-600',
    description: 'Specialized deep cleaning formula designed for all tile surfaces. Restores dull ceramic and marble tiles to a radiant shine while infusing a refreshing, long-lasting aroma. Choose the size that fits your needs.',
    features: [
      'Clean & Hygienic Tile Surfaces',
      'Restores Tile Shine & Brightness',
      'Long-Lasting Fragrance',
      'Safe for Marble, Ceramic & Porcelain'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '500ml',
    isFlagship: true,
    sizes: [
      {
        label: 'Small',
        volume: '500ml',
        price: 2000,
        originalPrice: 2500,
        image: '/images/omasok-tiles-wash-multipurpose-small.png'
      },
      {
        label: 'Medium',
        volume: '1 Liter',
        price: 3500,
        originalPrice: 4200,
        image: '/images/omasok-tiles-wash-multipurpose-medium.png'
      },
      {
        label: 'Large',
        volume: '1.5 Liters',
        price: 4800,
        originalPrice: 5800,
        image: '/images/omasok-tiles-wash-multipurpose-large.png'
      }
    ]
  },
  {
    id: 'omasok-toilet-orange-1l',
    name: 'OMASOK Toilet Wash Triple Action',
    subtitle: 'Powerful Germ Exterminator & Stain Remover — 1 Liter',
    category: 'Toilet & Washroom',
    price: 3800,
    originalPrice: 4500,
    rating: 4.95,
    reviewsCount: 189,
    image: '/images/omasok-toilet-wash-orange.jpg',
    badge: 'Triple Action',
    badgeColor: 'bg-amber-600',
    description: 'Heavy-duty toilet bowl gel cleaner formulated with Triple Action active agents to dissolve stubborn mineral stains, remove limescale, and eliminate 99.9% of bacteria for a sparkling, odour-free toilet.',
    features: [
      'Cleans & Removes Stubborn Ring Stains',
      'Disinfects & Eliminates Odours',
      'Sparkling Finish on Every Flush',
      'Kills 99.9% of Household Germs'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '1 Liter',
    isFlagship: true
  },
  {
    id: 'omasok-tile-blue-triple-action',
    name: 'OMASOK Tiles Wash Triple Action',
    subtitle: 'Industrial Strength Blue Formula for Deep Grout & Tiles — Available in 3 Sizes',
    category: 'Tile Cleaners',
    price: 2100,
    originalPrice: 2600,
    rating: 4.88,
    reviewsCount: 115,
    image: '/images/omasok-tiles-wash-blue-small.png',
    badge: 'Triple Action',
    badgeColor: 'bg-sky-600',
    description: 'High-intensity tile wash crafted for tough grout lines, outdoor patio tiles, and commercial floorings. Delivers maximum disinfectant power with instant sparkling results. Choose the size that fits your needs.',
    features: [
      'Cleans Tough Dirt & Oil Grease',
      'Disinfects High Foot-Traffic Floors',
      'Instant Sparkle Finish',
      'Kills Germs on Contact'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '500ml',
    isFlagship: true,
    sizes: [
      {
        label: 'Small',
        volume: '500ml',
        price: 2100,
        originalPrice: 2600,
        image: '/images/omasok-tiles-wash-blue-small.png'
      },
      {
        label: 'Medium',
        volume: '1 Liter',
        price: 3600,
        originalPrice: 4300,
        image: '/images/omasok-tiles-wash-blue-medium.png'
      },
      {
        label: 'Large',
        volume: '1.5 Liters',
        price: 4900,
        originalPrice: 5900,
        image: '/images/omasok-tiles-wash-blue-large.jpg'
      }
    ]
  },
  {
    id: 'omasok-pink-4l-gallon',
    name: 'OMASOK Tiles Wash All Purpose (4L Economy Gallon)',
    subtitle: 'Bulk Refill Supply for Homes, Offices & Businesses',
    category: 'Bundles & Bulk Packs',
    price: 12500,
    originalPrice: 15000,
    rating: 5.0,
    reviewsCount: 76,
    image: '/images/omasok-tiles-wash-pink-4l.jpg',
    badge: 'Save 17%',
    badgeColor: 'bg-emerald-600',
    description: 'Economy 4-Liter refill gallon of our popular Pink All Purpose Tiles Wash. Highly concentrated and ideal for large residential properties, offices, restaurants, and hotels that need ongoing supply.',
    features: [
      '4× Refill Value in One Gallon',
      'Highly Concentrated Formula',
      'Long-Lasting Cleanliness & Fragrance',
      'Free Pour Spout Included'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '4 Liters'
  },
  {
    id: 'omasok-toilet-4l-gallon',
    name: 'OMASOK Toilet Wash Triple Action (4L Refill Pack)',
    subtitle: 'Heavy-Duty Commercial Sanitation Size for Facilities & Homes',
    category: 'Bundles & Bulk Packs',
    price: 13500,
    originalPrice: 16000,
    rating: 4.92,
    reviewsCount: 53,
    image: '/images/omasok-toilet-wash-orange-4l.jpg',
    badge: 'Bulk Savings',
    badgeColor: 'bg-emerald-600',
    description: 'Commercial 4-Liter refill gallon of OMASOK Triple Action Toilet Wash. Engineered for janitorial services, facility managers, and busy homes that demand maximum hygiene at minimum cost.',
    features: [
      'Triple Action Concentrated Formula',
      'Kills Germs & Microorganisms',
      'Prevents Limescale Build-Up',
      'Maximum Cost Efficiency Per Wash'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '4 Liters'
  },
  {
    id: 'omasok-duo-clean-bundle',
    name: 'OMASOK Ultimate Duo Sanitation Pack',
    subtitle: 'Complete Home Hygiene Starter Kit — 1L Pink + 1L Orange',
    category: 'Bundles & Bulk Packs',
    price: 6900,
    originalPrice: 8500,
    rating: 4.97,
    reviewsCount: 210,
    image: '/images/omasok-duo-clean-bundle.jpg',
    badge: 'Popular Combo',
    badgeColor: 'bg-purple-600',
    description: 'The ultimate household hygiene duo! Includes 1 bottle of OMASOK All Purpose Tiles Wash (Pink) and 1 bottle of OMASOK Toilet Wash Triple Action (Orange) — everything you need for sparkling floors and a disinfected bathroom.',
    features: [
      'Complete Floor & Bathroom Protection',
      'Sparkling Tiles + Disinfected Toilet',
      'Bonus Cleaning Sponge Included',
      'Unbeatable Bundle Value'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '2 Bottles (2 Liters Total)'
  },
  {
    id: 'omasok-trio-master-bundle',
    name: 'OMASOK Trio Master Power Clean Bundle',
    subtitle: 'All 3 Flagship Formulas in One Power Box — Pink + Orange + Blue',
    category: 'Bundles & Bulk Packs',
    price: 9900,
    originalPrice: 12500,
    rating: 5.0,
    reviewsCount: 312,
    image: '/images/omasok-trio-master-bundle.jpg',
    badge: 'Best Value',
    badgeColor: 'bg-rose-600',
    description: 'Total home protection in one order. Includes all three OMASOK flagship formulas: All Purpose Pink Tile Wash, Triple Action Orange Toilet Wash, and Triple Action Blue Tile Wash — for every surface in your home.',
    features: [
      'Covers All Tiles, Bathrooms & Heavy-Duty Areas',
      'Includes 1L Pink + 1L Orange + 1L Blue',
      'Maximum Savings vs. Buying Separately',
      'Complimentary Microfiber Cloth Included'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '3 Bottles (3 Liters Total)'
  }
];

export const CATEGORIES = [
  'All',
  'Tile Cleaners',
  'Toilet & Washroom',
  'Bundles & Bulk Packs'
] as const;

export const BUSINESS_INFO = {
  name: 'OMASOK Hygiene Products',
  phone: '08163357304',
  whatsappNumber: '2348163357304',
  formattedPhone: '+234 816 335 7304',
  // email: 'sales@omasokhygiene.com',
  // address: '15 Commercial Avenue, Ikeja Industrial Zone, Lagos, Nigeria',
  workingHours: 'Mon - Sat: 8:00 AM - 6:00 PM',
  tagline: 'Clean, Disinfect, Sparkle & Protect'
};
