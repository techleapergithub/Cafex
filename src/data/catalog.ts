export type ProductCategory =
  | 'Momos'
  | 'Sandwiches'
  | 'Coffee'
  | 'Quick Bites'
  | 'Burgers'
  | 'Beverages';

export type ModelKey = 'coffee' | 'momos' | 'sandwich' | 'fries' | 'burger';

export type AvailabilityStatus = 'Available' | 'Limited Batch' | 'Sold Out';

export interface MenuProduct {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  isPlaceholderPrice?: boolean;
  availability: AvailabilityStatus;
  prepTime: string;
  dietary: 'Veg' | 'Vegan';
  featured?: boolean;
  modelKey?: ModelKey;
  image: string;
  description: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  validity: string;
  price: number;
  isPlaceholderPrice?: boolean;
  includedItems: string[];
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Coffee Preparation'
    | 'Momos'
    | 'Sandwiches'
    | 'Café Interiors'
    | 'Food Photography'
    | 'Customer Atmosphere';
  caption: string;
  image: string;
  span: 'tall' | 'wide' | 'square';
}

export interface CustomerReview {
  id: string;
  authorLabel: string;
  context: string;
  rating: number;
  quote: string;
  source: string;
  isPlaceholder?: boolean;
}

export const MENU_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Momos',
  'Sandwiches',
  'Coffee',
  'Quick Bites',
  'Burgers',
  'Beverages',
];

export const BRAND_CONFIG = {
  name: 'CAFEX',
  tagline: 'Good Food. Great Coffee. Better Moments.',
  currencySymbol: '₹',
  pricingNotice:
    'Configurable placeholder pricing shown — edit server/data/store.json & src/data/catalog.ts with live menu prices.',
  contact: {
    addressLine: 'Configure your CAFEX flagship street address here',
    cityLine: 'City, State & Postal Code',
    hours: 'Daily · 8:00 AM – 11:00 PM (Editable)',
    phone: '+91 00000 00000 (Configure Store Phone)',
    email: 'hello@cafex.example (Configure Store Email)',
  },
};

export const MENU_PRODUCTS: MenuProduct[] = [
  {
    id: 'momo-steamed-classic',
    name: 'Classic Steamed Herb Momos',
    category: 'Momos',
    price: 160,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '12 mins',
    dietary: 'Veg',
    featured: true,
    modelKey: 'momos',
    image: '/images/momos-platter.jpg',
    description:
      'Delicate hand-pleated dumplings filled with finely chopped garden vegetables, ginger, and toasted sesame, served with house roasted red chili-garlic dip.',
  },
  {
    id: 'momo-pan-tossed',
    name: 'Caramelized Chili Pan Momos',
    category: 'Momos',
    price: 195,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '15 mins',
    dietary: 'Veg',
    modelKey: 'momos',
    image: '/images/momos-platter.jpg',
    description:
      'Steamed momos lightly seared on cast iron and glazed with smoky garlic, spring scallions, and mild crushed chili.',
  },
  {
    id: 'momo-paneer-tandoor',
    name: 'Charred Cottage Cheese Momos',
    category: 'Momos',
    price: 210,
    isPlaceholderPrice: true,
    availability: 'Limited Batch',
    prepTime: '15 mins',
    dietary: 'Veg',
    modelKey: 'momos',
    image: '/images/momos-platter.jpg',
    description:
      'Soft cottage cheese and roasted bell pepper filling wrapped in thin pastry, finished with creamy mint-herb crema.',
  },
  {
    id: 'sandwich-artisan-club',
    name: 'CAFEX Signature Grilled Club',
    category: 'Sandwiches',
    price: 240,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '10 mins',
    dietary: 'Veg',
    featured: true,
    modelKey: 'sandwich',
    image: '/images/grilled-sandwich.jpg',
    description:
      'Golden toasted sourdough layered with aged cheddar, crisp romaine, vine-ripened tomato, pickled cucumber, and house basil-garlic aioli.',
  },
  {
    id: 'sandwich-pesto-melt',
    name: 'Roasted Veg & Pesto Melt',
    category: 'Sandwiches',
    price: 255,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '12 mins',
    dietary: 'Veg',
    modelKey: 'sandwich',
    image: '/images/grilled-sandwich.jpg',
    description:
      'Char-grilled zucchini, caramelized onions, and mozzarella pressed between multigrain artisan loaves with fresh walnut pesto.',
  },
  {
    id: 'coffee-signature-latte',
    name: 'CAFEX Velvet House Latte',
    category: 'Coffee',
    price: 175,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '5 mins',
    dietary: 'Veg',
    featured: true,
    modelKey: 'coffee',
    image: '/images/coffee-latte.jpg',
    description:
      'Double ristretto of medium-dark single-origin Arabica folded into micro-textured steamed milk with subtle notes of roasted hazelnut and cocoa.',
  },
  {
    id: 'coffee-caramel-flat-white',
    name: 'Salted Caramel Flat White',
    category: 'Coffee',
    price: 195,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '6 mins',
    dietary: 'Veg',
    modelKey: 'coffee',
    image: '/images/coffee-latte.jpg',
    description:
      'Silky espresso paired with house-cooked brown butter caramel and a touch of flaky sea salt.',
  },
  {
    id: 'coffee-pour-over',
    name: 'Single-Origin Pour Over',
    category: 'Coffee',
    price: 185,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '7 mins',
    dietary: 'Vegan',
    modelKey: 'coffee',
    image: '/images/coffee-latte.jpg',
    description:
      'Hand-poured V60 brew highlighting clean stone-fruit brightness and honeyed dark chocolate finish.',
  },
  {
    id: 'quick-crispy-fries',
    name: 'Sea-Salt Hand-Cut Fries',
    category: 'Quick Bites',
    price: 145,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '8 mins',
    dietary: 'Vegan',
    featured: true,
    modelKey: 'fries',
    image: '/images/french-fries.jpg',
    description:
      'Twice-cooked golden skin-on fries dusted with rosemary sea salt, served in crisp kraft wrap with smoked paprika dip.',
  },
  {
    id: 'quick-truffle-fries',
    name: 'Herb & Parmesan Crinkle Fries',
    category: 'Quick Bites',
    price: 185,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '9 mins',
    dietary: 'Veg',
    modelKey: 'fries',
    image: '/images/french-fries.jpg',
    description:
      'Crisp golden fries tossed warm with aged parmesan shavings, crushed black pepper, and fresh parsley.',
  },
  {
    id: 'burger-brioche-craft',
    name: 'Artisan Brioche Café Burger',
    category: 'Burgers',
    price: 265,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '14 mins',
    dietary: 'Veg',
    featured: true,
    modelKey: 'burger',
    image: '/images/artisan-burger.jpg',
    description:
      'Toasted sesame brioche bun stacked with a crisp herb-crusted patty, melted cheddar, caramelized onions, tomato, butter lettuce, and CAFEX burger sauce.',
  },
  {
    id: 'burger-smoky-melt',
    name: 'Smoky Chipotle Double Melt',
    category: 'Burgers',
    price: 290,
    isPlaceholderPrice: true,
    availability: 'Sold Out',
    prepTime: '16 mins',
    dietary: 'Veg',
    modelKey: 'burger',
    image: '/images/artisan-burger.jpg',
    description:
      'Double-layered griddled patty with smoked gouda, pickled jalapeños, and roasted garlic chipotle glaze.',
  },
  {
    id: 'bev-iced-caramel-brew',
    name: 'Iced Caramel Cloud Latte',
    category: 'Beverages',
    price: 210,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '5 mins',
    dietary: 'Veg',
    featured: true,
    modelKey: 'coffee',
    image: '/images/coffee-latte.jpg',
    description:
      'Slow-steeped cold espresso poured over crystal ice, chilled oat-dairy blend, and cold-whisked caramel cream foam.',
  },
  {
    id: 'bev-citrus-cold-brew',
    name: 'Sparkling Espresso Tonic',
    category: 'Beverages',
    price: 195,
    isPlaceholderPrice: true,
    availability: 'Available',
    prepTime: '4 mins',
    dietary: 'Vegan',
    modelKey: 'coffee',
    image: '/images/coffee-latte.jpg',
    description:
      'Bright floral espresso floated over botanical tonic water and fresh Valencia orange peel.',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-coffee-sandwich',
    title: 'Coffee & Sandwich Combo',
    subtitle: 'Morning & Midday Pairing',
    description:
      'Pair one CAFEX Velvet House Latte with our Signature Grilled Club Sandwich on warm toasted sourdough.',
    validity: 'Valid Mon–Fri · 8:00 AM – 2:00 PM (Editable)',
    price: 360,
    isPlaceholderPrice: true,
    includedItems: ['CAFEX Velvet House Latte', 'CAFEX Signature Grilled Club'],
    image: '/images/grilled-sandwich.jpg',
  },
  {
    id: 'offer-evening-snack',
    title: 'Evening Snack Combo',
    subtitle: 'Golden Hour Craving',
    description:
      'Classic Steamed Herb Momos paired with Sea-Salt Hand-Cut Fries and a chilled Sparkling Espresso Tonic.',
    validity: 'Valid Daily · 4:00 PM – 7:30 PM (Editable)',
    price: 440,
    isPlaceholderPrice: true,
    includedItems: [
      'Classic Steamed Herb Momos',
      'Sea-Salt Hand-Cut Fries',
      'Sparkling Espresso Tonic',
    ],
    image: '/images/momos-platter.jpg',
  },
  {
    id: 'offer-friends-special',
    title: 'Friends Special Combo',
    subtitle: 'Built for Table Sharing',
    description:
      'Two Artisan Brioche Café Burgers, one shareable Sea-Salt Fries basket, one platter of Momos, and two Iced Caramel Cloud Lattes.',
    validity: 'Valid All Week · Dine-in & Takeaway (Editable)',
    price: 980,
    isPlaceholderPrice: true,
    includedItems: [
      '2x Artisan Brioche Café Burger',
      'Sea-Salt Hand-Cut Fries',
      'Classic Steamed Herb Momos',
      '2x Iced Caramel Cloud Latte',
    ],
    image: '/images/artisan-burger.jpg',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-coffee-prep',
    title: 'Precision Rosetta Pour',
    category: 'Coffee Preparation',
    caption: 'Single-origin espresso crowned with micro-textured steamed milk.',
    image: '/images/coffee-latte.jpg',
    span: 'tall',
  },
  {
    id: 'gal-cafe-interior',
    title: 'Warm Daylight Lounge',
    category: 'Café Interiors',
    caption: 'Cream plaster arches, walnut tables, and caramel leather seating designed for slow mornings.',
    image: '/images/cafe-interior.jpg',
    span: 'wide',
  },
  {
    id: 'gal-momos',
    title: 'Hand-Pleated Steamed Momos',
    category: 'Momos',
    caption: 'Steamed fresh to order with house-roasted chili garlic dipping sauce.',
    image: '/images/momos-platter.jpg',
    span: 'square',
  },
  {
    id: 'gal-sandwich',
    title: 'Toasted Sourdough Club',
    category: 'Sandwiches',
    caption: 'Layered crunch, melted cheddar, and garden-fresh greens.',
    image: '/images/grilled-sandwich.jpg',
    span: 'square',
  },
  {
    id: 'gal-food-burger',
    title: 'Artisan Brioche Craft',
    category: 'Food Photography',
    caption: 'Seared patty on house-baked sesame brioche with caramelized onions.',
    image: '/images/artisan-burger.jpg',
    span: 'tall',
  },
  {
    id: 'gal-atmosphere-iced',
    title: 'Afternoon Cold Brew Bar',
    category: 'Customer Atmosphere',
    caption: 'Chilled caramel cloud lattes and espresso tonics crafted for unhurried catch-ups.',
    image: '/images/coffee-latte.jpg',
    span: 'square',
  },
  {
    id: 'gal-fries',
    title: 'Golden Rosemary Fries',
    category: 'Food Photography',
    caption: 'Crisp twice-cooked fries tucked into minimalist kraft sleeves.',
    image: '/images/french-fries.jpg',
    span: 'square',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'review-slot-1',
    authorLabel: 'Verified Customer Testimonial Slot #1',
    context: 'Editable — add verified guest name & visit date',
    rating: 5,
    quote:
      '[Editable Placeholder] Insert an authentic customer testimonial about CAFEX espresso balance, cozy sunlit seating, and grilled sourdough sandwiches.',
    source: 'Real Customer Review Slot · Edit in src/data/catalog.ts',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-2',
    authorLabel: 'Verified Customer Testimonial Slot #2',
    context: 'Editable — add verified guest name & visit date',
    rating: 5,
    quote:
      '[Editable Placeholder] Insert an authentic customer testimonial highlighting freshly steamed momos, crisp hand-cut fries, and warm barista hospitality.',
    source: 'Real Customer Review Slot · Edit in src/data/catalog.ts',
    isPlaceholder: true,
  },
  {
    id: 'review-slot-3',
    authorLabel: 'Verified Customer Testimonial Slot #3',
    context: 'Editable — add verified guest name & visit date',
    rating: 5,
    quote:
      '[Editable Placeholder] Insert a verified review imported from Google Business Profile or direct in-café feedback cards before launch.',
    source: 'Real Customer Review Slot · Edit in src/data/catalog.ts',
    isPlaceholder: true,
  },
];

export interface ShowcaseModelSpec {
  key: ModelKey;
  title: string;
  subtitle: string;
  modelUrl: string;
  fallbackImage: string;
  linkedProductId: string;
  highlights: string[];
  supportsExplodedView?: boolean;
}

export const SHOWCASE_MODELS: ShowcaseModelSpec[] = [
  {
    key: 'coffee',
    title: 'Artisan Latte & Espresso',
    subtitle: 'Ceramic Cup · Rosetta Crema · Animated Steam · Roasted Beans',
    modelUrl: '/models/coffee-cup.glb',
    fallbackImage: '/images/coffee-latte.jpg',
    linkedProductId: 'coffee-signature-latte',
    highlights: ['Single-origin Arabica crema', 'Glazed stoneware cup & saucer', 'Floating roasted beans'],
  },
  {
    key: 'momos',
    title: 'Hand-Pleated Steamed Momos',
    subtitle: 'Stoneware Plate · Chili Dip Bowl · Delicate Steam',
    modelUrl: '/models/momos-plate.glb',
    fallbackImage: '/images/momos-platter.jpg',
    linkedProductId: 'momo-steamed-classic',
    highlights: ['6 pleated artisan dumplings', 'House red chili-garlic dip', 'Fresh herb garnish'],
  },
  {
    key: 'sandwich',
    title: 'Layered Grilled Sandwich',
    subtitle: 'Interactive Exploded-View · Bread · Greens · Cheddar · Sauce',
    modelUrl: '/models/club-sandwich.glb',
    fallbackImage: '/images/grilled-sandwich.jpg',
    linkedProductId: 'sandwich-artisan-club',
    highlights: ['Char-marked sourdough', 'Interactive layer explosion', 'Aged cheddar & crisp greens'],
    supportsExplodedView: true,
  },
  {
    key: 'fries',
    title: 'Golden Hand-Cut Fries',
    subtitle: 'CAFEX Kraft Packaging · Crispy Cut · Gentle Float',
    modelUrl: '/models/french-fries.glb',
    fallbackImage: '/images/french-fries.jpg',
    linkedProductId: 'quick-crispy-fries',
    highlights: ['Twice-cooked golden fries', 'Matte kraft paper sleeve', 'Rosemary sea-salt finish'],
  },
  {
    key: 'burger',
    title: 'Artisan Brioche Burger',
    subtitle: 'Sesame Brioche · Seared Patty · Melted Cheddar · Fresh Greens',
    modelUrl: '/models/artisan-burger.glb',
    fallbackImage: '/images/artisan-burger.jpg',
    linkedProductId: 'burger-brioche-craft',
    highlights: ['Toasted sesame crown', 'Melted cheddar & herb sauce', 'Crisp lettuce & ripe tomato'],
    supportsExplodedView: true,
  },
];
