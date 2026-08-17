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
  category: 'Tile Cleaners' | 'Toilet & Washroom' | 'Bundles & Bulk Packs' | 'Specialty Surface Care';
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
      'Long Last Fragrance',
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
    subtitle: 'Powerful Germ Exterminator & Stain Remover',
    category: 'Toilet & Washroom',
    price: 3800,
    originalPrice: 4500,
    rating: 4.95,
    reviewsCount: 189,
    image: '/images/omasok-toilet-wash-orange.jpg',
    badge: 'Triple Action',
    badgeColor: 'bg-amber-600',
    description: 'Heavy duty toilet bowl gel cleaner formulated with Triple Action active agents to dissolve stubborn mineral stains, remove limescale, and eliminate 99.9% of bacteria.',
    features: [
      'Cleans & Removes Stubborn Ring Stains',
      'Disinfects & Eliminates Odors',
      'Sparkling Finish',
      'Kills 99.9% of Household Germs'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '1 Liter',
    isFlagship: true
  },
  {
    id: 'omasok-tile-blue-1l',
    name: 'OMASOK Tiles Wash Triple Action',
    subtitle: 'Industrial Strength Blue Formula for Deep Grout & Tiles',
    category: 'Tile Cleaners',
    price: 3600,
    originalPrice: 4300,
    rating: 4.88,
    reviewsCount: 115,
    image: '/images/omasok-tiles-wash-blue.jpg',
    badge: 'Triple Action',
    badgeColor: 'bg-sky-600',
    description: 'High-intensity tile wash crafted for tough grout lines, outdoor patio tiles, and commercial floorings. Delivers maximum disinfectant power with instant sparkling results.',
    features: [
      'Cleans Tough Dirt & Oil Grease',
      'Disinfects High Foot-Traffic Floors',
      'Instant Sparkle Finish',
      'Kills Germs on Contact'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '1 Liter',
    isFlagship: true
  },
  {
    id: 'omasok-pink-4l-gallon',
    name: 'OMASOK Tiles Wash All Purpose (4L Economy Gallon)',
    subtitle: 'Bulk Supply for Homes & Offices',
    category: 'Bundles & Bulk Packs',
    price: 12500,
    originalPrice: 15000,
    rating: 5.0,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80',
    badge: 'Save 20%',
    badgeColor: 'bg-emerald-600',
    description: 'Economy 4-Liter refill pack of our popular Pink All Purpose Tiles Wash. Ideal for large residential properties, offices, restaurants, and hotels.',
    features: [
      '4x Refill Value',
      'Long Lasting Cleanliness',
      'Highly Concentrated Formula',
      'Free Pour Spout Included'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '4 Liters'
  },
  {
    id: 'omasok-toilet-4l-gallon',
    name: 'OMASOK Toilet Wash Triple Action (4L Refill Pack)',
    subtitle: 'Heavy Duty Commercial Sanitation Size',
    category: 'Bundles & Bulk Packs',
    price: 13500,
    originalPrice: 16000,
    rating: 4.92,
    reviewsCount: 53,
    image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=800&q=80',
    badge: 'Bulk Savings',
    badgeColor: 'bg-emerald-600',
    description: 'Commercial 4-Liter container of Omasok Triple Action Toilet Wash. Engineered for janitorial services, facility managers, and busy homes.',
    features: [
      'Triple Action Concentrated Formula',
      'Kills Germs & Microorganisms',
      'Prevents Limescale Build-up',
      'Maximum Cost Efficiency'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '4 Liters'
  },
  {
    id: 'omasok-duo-clean-bundle',
    name: 'OMASOK Ultimate Duo Sanitation Pack (1L Pink + 1L Orange)',
    subtitle: 'Complete Home Hygiene Starter Kit',
    category: 'Bundles & Bulk Packs',
    price: 6900,
    originalPrice: 8500,
    rating: 4.97,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular Combo',
    badgeColor: 'bg-purple-600',
    description: 'The ultimate household hygiene duo! Contains 1 Bottle of Omasok All Purpose Tiles Wash (Pink) and 1 Bottle of Omasok Toilet Wash Triple Action (Orange).',
    features: [
      'Complete Floor & Bathroom Protection',
      'Sparkling Tiles + Disinfected Toilets',
      'Bonus Cleaning Sponge Included',
      'Unbeatable Value'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '2 Bottles (2 Liters Total)'
  },
  {
    id: 'omasok-trio-master-bundle',
    name: 'OMASOK Trio Master Power Clean Bundle (Pink + Orange + Blue)',
    subtitle: 'All 3 Flagship Formulas in One Power Box',
    category: 'Bundles & Bulk Packs',
    price: 9900,
    originalPrice: 12500,
    rating: 5.0,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Value',
    badgeColor: 'bg-rose-600',
    description: 'Get total home protection with all three Omasok flagship formulations: All Purpose Pink Tile Wash, Triple Action Orange Toilet Wash, and Triple Action Blue Tile Wash.',
    features: [
      'Covers All Tiles, Bathrooms & Heavy Duty Areas',
      'Includes 1L Pink, 1L Orange & 1L Blue Bottles',
      'Maximum Savings & Instant Ordering',
      'Complimentary Microfiber Cloth'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '3 Bottles (3 Liters Total)'
  },
  {
    id: 'omasok-grout-stain-remover',
    name: 'OMASOK Grout & Hard Surface Stain Exterminator',
    subtitle: 'Specialty Deep Action Cleaner',
    category: 'Specialty Surface Care',
    price: 4200,
    originalPrice: 5000,
    rating: 4.85,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80',
    badge: 'Specialty',
    badgeColor: 'bg-teal-600',
    description: 'Targeted spot treatment for dark grout lines, oxidized tiles, mold stains, and hard water scale buildup.',
    features: [
      'Precision Applicator Nozzle',
      'Fast Acting Stain Dissolution',
      'No Aggressive Scrubbing Required',
      'Protects Grout Sealant'
    ],
    caution: 'Do not use with any other chemical, especially Hypo & Jik',
    inStock: true,
    size: '750ml Spray'
  }
];

export const CATEGORIES = [
  'All',
  'Tile Cleaners',
  'Toilet & Washroom',
  'Bundles & Bulk Packs',
  'Specialty Surface Care'
] as const;

export const BUSINESS_INFO = {
  name: 'OMASOK Hygiene Products',
  phone: '08163357304',
  whatsappNumber: '2348163357304',
  formattedPhone: '+234 816 335 7304',
  email: 'sales@omasokhygiene.com',
  address: '15 Commercial Avenue, Ikeja Industrial Zone, Lagos, Nigeria',
  workingHours: 'Mon - Sat: 8:00 AM - 6:00 PM',
  tagline: 'Clean, Disinfect, Sparkle & Protect'
};
