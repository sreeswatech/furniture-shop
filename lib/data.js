export const shop = {
  name: 'Home&Kitchen',
  tagline: 'Finds',
  phone: '+1 (555) 234-5678',
  whatsapp: '15552345678',
  email: 'hello@homekitchenfinds.com',
  address: '742 Evergreen Terrace, Suite 200, Portland, OR',
  hours: 'Monday – Saturday, 9:00 AM – 8:00 PM',
};

export const heroProduct = {
  slug: 'accent-chair',
  name: 'Accent Chair',
  price: 189,
  image: '/images/hero-chair.jpg',
  colors: [
    { name: 'Cozy Beige', hex: '#E6DDD0' },
    { name: 'Forest Moss', hex: '#3A4038' },
    { name: 'Warm Taupe', hex: '#A89F91' },
  ],
};

export const products = [
  {
    slug: 'modern-dining-chair',
    name: 'Modern Dining Chair',
    category: 'Living Room',
    price: 139,
    rating: 5,
    trending: true,
    image: '/images/prod-dining-chair.jpg',
    material: 'Solid light oak frame, breathable bouclé seat',
    size: '56 × 54 × 78 cm',
    description:
      'Sculpted for long dinners and effortless conversation, our Modern Dining Chair pairs a softly curved upholstered backrest with warm solid oak legs.',
  },
  {
    slug: 'minimalist-side-table',
    name: 'Minimalist Side Table',
    category: 'Living Room',
    price: 99,
    rating: 5,
    trending: true,
    image: '/images/prod-side-table.jpg',
    material: 'Natural solid white oak, matte oil finish',
    size: '45 × 45 × 52 cm',
    description:
      'A compact three-legged accent table crafted from solid oak. Ideal beside a sofa, reading chair, or bed for plants, books, and morning coffee.',
  },
  {
    slug: 'ceramic-dinner-set',
    name: 'Ceramic Dinner Set',
    category: 'Kitchen',
    price: 79,
    rating: 5,
    trending: true,
    image: '/images/prod-dinner-set.jpg',
    material: 'Hand-glazed stoneware ceramic, dishwasher & microwave safe',
    size: '12-piece set (4 dinner plates, 4 bowls, 4 mugs)',
    description:
      'Tactile off-white stoneware finished with a subtle speckled glaze and toasted rim. Designed to elevate everyday meals and weekend hosting alike.',
  },
  {
    slug: 'wooden-kitchen-rack',
    name: 'Wooden Kitchen Rack',
    category: 'Kitchen',
    price: 129,
    rating: 5,
    trending: true,
    image: '/images/prod-kitchen-rack.jpg',
    material: 'Sustainable Moso bamboo, water-resistant finish',
    size: '48 × 22 × 36 cm',
    description:
      'Two-tier countertop organizer that keeps spices, canisters, and fresh herbs neatly arranged while warming up your kitchen workspace.',
  },
  {
    slug: 'glass-storage-jar',
    name: 'Glass Storage Jar',
    category: 'Kitchen',
    price: 24,
    rating: 5,
    trending: true,
    image: '/images/prod-storage-jars.jpg',
    material: 'Borosilicate glass with airtight bamboo silicone-seal lid',
    size: 'Set of 2 (1200 ml & 750 ml)',
    description:
      'Crystal-clear pantry jars with natural bamboo lids that lock in freshness for dry grains, coffee beans, oats, and pasta.',
  },
  {
    slug: 'accent-chair',
    name: 'Accent Chair',
    category: 'Living Room',
    price: 189,
    rating: 5,
    trending: false,
    image: '/images/hero-chair.jpg',
    material: 'Linen-blend upholstery, solid walnut tapered legs',
    size: '74 × 78 × 80 cm',
    description:
      'Our signature lounge silhouette wrapped in cozy textured linen with generously cushioned support and warm mid-century walnut legs.',
  },
  {
    slug: 'cozy-linen-sofa',
    name: 'Cozy Linen Sofa & Table',
    category: 'Living Room',
    price: 849,
    originalPrice: 1199,
    rating: 5,
    bestseller: true,
    image: '/images/banner-living.jpg',
    material: 'Kiln-dried hardwood frame, performance linen, solid walnut table',
    size: '215 × 90 × 82 cm',
    description:
      'Timeless three-seat comfort upholstered in stain-resistant oatmeal linen, paired with warm timber accents for an inviting living space.',
  },
  {
    slug: 'dutch-oven-essentials',
    name: 'Enamel Dutch Oven Set',
    category: 'Kitchen',
    price: 145,
    originalPrice: 210,
    rating: 5,
    bestseller: true,
    image: '/images/banner-kitchen.jpg',
    material: 'Enameled cast iron, acacia wood board & utensils',
    size: '5.5 Qt pot + 4-piece prep tools',
    description:
      'From slow-simmered stews to crusty artisan bread, this cream enameled cast iron Dutch oven and prep bundle is built for daily cooking.',
  },
  {
    slug: 'oak-sideboard-bundle',
    name: 'Oak Sideboard & Lounge Set',
    category: 'Living Room',
    price: 699,
    originalPrice: 1149,
    rating: 5,
    bestseller: true,
    image: '/images/promo-bestsellers.jpg',
    material: 'White oak veneer, solid wood legs, linen armchair',
    size: 'Sideboard 140 × 42 × 75 cm',
    description:
      'Bestselling Scandinavian living room pairing featuring our soft-close oak credenza and matching timber-frame lounge chair.',
  },
];

export const articles = [
  {
    slug: '7-easy-ways-to-refresh-your-living-room',
    date: 'August 10, 2024',
    tag: 'Decor Tips',
    title: '7 Easy Ways to Refresh Your Living Room',
    image: '/images/blog-living-room.jpg',
    excerpt:
      'Simple layout tweaks, warm textures, and thoughtful lighting can transform your living space in a single weekend.',
  },
  {
    slug: 'small-kitchen-organization-ideas-that-actually-work',
    date: 'August 08, 2024',
    tag: 'Kitchen',
    title: 'Small Kitchen Organization Ideas That Actually Work',
    image: '/images/banner-kitchen.jpg',
    excerpt:
      'Maximize every inch of counter and pantry space with tiered bamboo racks, clear glass jars, and zone-based storage.',
  },
  {
    slug: 'simple-home-decor-ideas-on-a-budget',
    date: 'August 05, 2024',
    tag: 'Home Care',
    title: 'Simple Home Decor Ideas on a Budget',
    image: '/images/blog-decor.jpg',
    excerpt:
      'Create a calm, curated corner using natural wood accents, indoor greenery, and warm ambient lamps without overspending.',
  },
];

export const price = (n) => '₹' + Number(n).toFixed(2);
export const whatsappLink = (text) =>
  `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;
