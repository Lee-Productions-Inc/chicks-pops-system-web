// ─────────────────────────────────────────────────────────────
// DEMO DATA ONLY. Pages try the real API first (src/api/client.js)
// and fall back here so the storefront is fully browsable before a
// backend is connected. Safe to delete once wired to real data.
// ─────────────────────────────────────────────────────────────

export const navCategories = ['Chicken Pops', 'Sides', 'Drinks', 'Desserts']
export const flavorFilters = ['All Flavors', 'Spicy Pop', 'Cheesy Pop', 'Garlic & Herb']

export const sauceOptions = ['Honey Mustard', 'Smoky BBQ', 'Spicy Garlic Mayo']

export const mockProducts = [
  {
    id: 'garlic-mayo-chick-pops',
    name: 'Garlic Mayo Chick Pops',
    category: 'Chicken Pops',
    flavor: 'Garlic & Herb',
    price: 85,
    emoji: '🧄',
    rating: 4.8,
    reviews: 980,
    description:
      'Sweet and savory glaze with roasted garlic bits, tossed over our hand-breaded, 24-hour marinated chicken pops.',
  },
  {
    id: 'teriyaki-chick-pops',
    name: 'Teriyaki Chick Pops',
    category: 'Chicken Pops',
    flavor: 'Garlic & Herb',
    price: 85,
    emoji: '🍯',
    rating: 4.7,
    reviews: 860,
    description: 'Authentic teriyaki glaze for the brave hearts who love a sweet-savory finish on every bite.',
  },
  {
    id: 'cheese-chick-pops',
    name: 'Cheese Chick Pops',
    category: 'Chicken Pops',
    flavor: 'Cheesy Pop',
    price: 85,
    emoji: '🧀',
    rating: 4.9,
    reviews: 1200,
    description:
      "The OG crunch that started it all. Hand-breaded premium breast chunks, marinated for 24 hours in our secret 11-spice blend and fried to a perfect golden snap. Hot, juicy, and legendary.",
  },
  {
    id: 'buffalo-chick-pops',
    name: 'Buffalo Chick Pops',
    category: 'Chicken Pops',
    flavor: 'Spicy Pop',
    price: 85,
    emoji: '🌶️',
    rating: 4.6,
    reviews: 740,
    description: 'Gochujang-glazed chicken finished with a sesame flourish — smoky, sweet, and got a real kick.',
  },
  {
    id: 'classic-chicken-pops',
    name: 'Classic Chicken Pops',
    category: 'Chicken Pops',
    flavor: 'Garlic & Herb',
    price: 80,
    emoji: '🍗',
    rating: 4.7,
    reviews: 1500,
    description: 'Our original recipe, straight-up crispy and golden. Pick any sauce to make it your own.',
  },
  {
    id: 'spicy-chicken-pops',
    name: 'Spicy Chicken Pops',
    category: 'Chicken Pops',
    flavor: 'Spicy Pop',
    price: 85,
    emoji: '🔥',
    rating: 4.6,
    reviews: 610,
    description: 'Turned up several notches — for the ones who order "extra spicy" and mean it.',
  },
  {
    id: 'large-fries',
    name: 'Fries',
    category: 'Sides',
    flavor: null,
    price: 30,
    emoji: '🍟',
    rating: 4.5,
    reviews: 430,
    description: 'Golden, crispy-outside-fluffy-inside fries. Comes in Regular or Large.',
  },
  {
    id: 'coleslaw',
    name: 'Coleslaw',
    category: 'Sides',
    flavor: null,
    price: 35,
    emoji: '🥗',
    rating: 4.3,
    reviews: 210,
    description: 'Crisp, creamy, and just sweet enough to balance the crunch.',
  },
  {
    id: 'soft-drink',
    name: 'Soft Drink',
    category: 'Drinks',
    flavor: null,
    price: 15,
    emoji: '🥤',
    rating: 4.4,
    reviews: 300,
    description: 'Ice-cold soda in your choice of flavor.',
  },
  {
    id: 'iced-tea',
    name: 'Iced Tea',
    category: 'Drinks',
    flavor: null,
    price: 20,
    emoji: '🧊',
    rating: 4.5,
    reviews: 190,
    description: 'House-brewed iced tea, lightly sweetened.',
  },
  {
    id: 'fried-lemon-cubes',
    name: 'Fried Lemon Cubes',
    category: 'Desserts',
    flavor: null,
    price: 60,
    emoji: '🍋',
    rating: 4.6,
    reviews: 150,
    description: 'A Chick\'s Pops signature — warm, crisp-fried lemon cake bites dusted with sugar.',
  },
]

export const extraOptions = [
  { name: 'Extra Dip', price: 20 },
  { name: 'Rice', price: 15 },
  { name: 'Soft Drink', price: 15 },
]

export const mockAddresses = [
  {
    id: 1,
    label: 'Home',
    line: '245 Crispy Lane, Apartment 4B',
    area: 'Golden Batter Heights, CP 12345',
    isDefault: true,
  },
]

export const mockPaymentMethods = [{ id: 1, type: 'GCash', label: 'GCash', maskedNumber: '•••• •••• 5678', isDefault: true }]

export const mockOrders = [
  {
    id: '#CP-98234',
    date: 'Today, 12:45 PM',
    items: '2x Classic Pops, 1x Large Fries, 1x Cola',
    status: 'Preparing',
    total: 32.5,
  },
  {
    id: '#CP-98112',
    date: 'Today, 11:20 AM',
    items: '1x Party Bucket, 3x Dipping Sauces',
    status: 'Out for Delivery',
    total: 45.0,
  },
  {
    id: '#CP-97554',
    date: 'Oct 24, 2025 · 7:15 PM',
    items: '1x Spicy Chicken Pops, 1x Berry Shake',
    status: 'Delivered',
    total: 18.5,
  },
  {
    id: '#CP-97401',
    date: 'Oct 20, 2025 · 1:05 PM',
    items: '12x Garlic Parmesan Pops',
    status: 'Cancelled',
    total: 22.0,
  },
]
