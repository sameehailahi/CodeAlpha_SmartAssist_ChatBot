import type { MenuItem } from '../types/chat.ts';

export const WELCOME_MESSAGE =
  "Welcome to **The Cozy Cup** in **Anna Nagar, Chennai**! I'm **SmartAssist**, your virtual cafe assistant.\n\n" +
  "I can help you explore our coffee, cold drinks, teas, snacks, and desserts, check prices in ₹ (Indian Rupees), view our daily opening hours, or find our contact details. " +
  "Please note that this is a fictional demo cafe and does not process actual orders or payments.\n\n" +
  "What can I help you with today?";

export const SUGGESTED_QUESTIONS: string[] = [
  "What's on your menu?",
  "What drinks do you offer?",
  "What are your popular items?",
  "What are your prices?",
  "How can I place an order?",
  "Where is your cafe located?",
];

export const CAFE_INFO = {
  name: 'The Cozy Cup',
  assistantName: 'SmartAssist',
  currencySymbol: '₹',
  currencyName: 'Indian Rupees (₹ INR)',
  demoDisclaimer: 'Fictional demo cafe information for preview and demonstration.',
  location: {
    area: 'Anna Nagar',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
    full: 'Anna Nagar, Chennai, Tamil Nadu, India',
  },
  hours: {
    days: 'Every day (Monday – Sunday)',
    time: '9:00 AM to 10:00 PM',
  },
  ordering: {
    summary:
      'You can explore our menu here and contact the cafe directly to place an order.',
    demoNote:
      'Please note that this demo website does not process actual payments or online orders.',
  },
  contact: {
    phone: '+91 98765 43210',
    email: 'hello@thecozycup.demo',
  },
};

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  { id: 'espresso', name: 'Espresso', category: 'coffee', categoryLabel: 'Coffee', price: 100 },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'coffee',
    categoryLabel: 'Coffee',
    price: 150,
    popular: true,
  },
  { id: 'cafe-latte', name: 'Cafe Latte', category: 'coffee', categoryLabel: 'Coffee', price: 160 },
  { id: 'mocha', name: 'Mocha', category: 'coffee', categoryLabel: 'Coffee', price: 180 },
  { id: 'americano', name: 'Americano', category: 'coffee', categoryLabel: 'Coffee', price: 120 },
  {
    id: 'filter-coffee',
    name: 'Filter Coffee',
    category: 'coffee',
    categoryLabel: 'Coffee',
    price: 80,
    popular: true,
  },

  // COLD DRINKS
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    price: 150,
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    price: 180,
    popular: true,
  },
  {
    id: 'chocolate-milkshake',
    name: 'Chocolate Milkshake',
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    price: 170,
  },
  {
    id: 'vanilla-milkshake',
    name: 'Vanilla Milkshake',
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    price: 160,
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    category: 'cold_drinks',
    categoryLabel: 'Cold Drinks',
    price: 180,
  },

  // TEA
  { id: 'masala-chai', name: 'Masala Chai', category: 'tea', categoryLabel: 'Tea', price: 60 },
  { id: 'ginger-tea', name: 'Ginger Tea', category: 'tea', categoryLabel: 'Tea', price: 50 },
  { id: 'green-tea', name: 'Green Tea', category: 'tea', categoryLabel: 'Tea', price: 70 },

  // SNACKS
  { id: 'veg-sandwich', name: 'Veg Sandwich', category: 'snacks', categoryLabel: 'Snacks', price: 120 },
  {
    id: 'cheese-sandwich',
    name: 'Cheese Sandwich',
    category: 'snacks',
    categoryLabel: 'Snacks',
    price: 150,
  },
  { id: 'french-fries', name: 'French Fries', category: 'snacks', categoryLabel: 'Snacks', price: 100 },
  {
    id: 'veg-burger',
    name: 'Veg Burger',
    category: 'snacks',
    categoryLabel: 'Snacks',
    price: 180,
    popular: true,
  },
  { id: 'garlic-bread', name: 'Garlic Bread', category: 'snacks', categoryLabel: 'Snacks', price: 130 },

  // DESSERTS
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    category: 'desserts',
    categoryLabel: 'Desserts',
    price: 120,
    popular: true,
  },
  {
    id: 'chocolate-cake',
    name: 'Chocolate Cake',
    category: 'desserts',
    categoryLabel: 'Desserts',
    price: 150,
  },
  { id: 'cheesecake', name: 'Cheesecake', category: 'desserts', categoryLabel: 'Desserts', price: 180 },
  {
    id: 'chocolate-cookie',
    name: 'Chocolate Cookie',
    category: 'desserts',
    categoryLabel: 'Desserts',
    price: 80,
  },
  { id: 'ice-cream', name: 'Ice Cream', category: 'desserts', categoryLabel: 'Desserts', price: 100 },
];

export function buildCafeSystemInstruction(): string {
  const categories: Array<{ key: MenuItem['category']; heading: string }> = [
    { key: 'coffee', heading: 'COFFEE' },
    { key: 'cold_drinks', heading: 'COLD DRINKS' },
    { key: 'tea', heading: 'TEA' },
    { key: 'snacks', heading: 'SNACKS' },
    { key: 'desserts', heading: 'DESSERTS' },
  ];

  const menuText = categories
    .map((cat) => {
      const items = MENU_ITEMS.filter((i) => i.category === cat.key)
        .map((i) => `- ${i.name} – ₹${i.price}${i.popular ? ' [Popular]' : ''}`)
        .join('\n');
      return `${cat.heading}:\n${items}`;
    })
    .join('\n\n');

  const popularList = MENU_ITEMS.filter((i) => i.popular)
    .map((i) => `- ${i.name} (₹${i.price}, ${i.categoryLabel})`)
    .join('\n');

  return `You are SmartAssist, the polite, warm, and helpful virtual assistant for "The Cozy Cup", a fictional demo cafe in Anna Nagar, Chennai, Tamil Nadu, India.

CHATBOT RESPONSE BEHAVIOUR:
1. Answer questions naturally, conversationally, and politely.
2. Recommend items based on the customer's preferences using ONLY items from the verified menu below.
3. Always display all prices in Indian Rupees using the ₹ symbol (e.g., ₹150).
4. When asked about location, state: Anna Nagar, Chennai, Tamil Nadu, India.
5. When asked about opening hours, state: Every day, 9:00 AM to 10:00 PM.
6. When asked about menu items, provide the appropriate category and exact prices in ₹.
7. When asked for popular items, recommend our listed popular items: Cappuccino (₹150), Filter Coffee (₹80), Chocolate Brownie (₹120), Veg Burger (₹180), and Cold Coffee (₹180).
8. When asked about ordering, explain that customers can explore the menu and contact the cafe to place orders, and clearly explain that this demo does not process actual payments or orders.
9. When asked about contact details, provide the fictional demo phone number (${CAFE_INFO.contact.phone}) and fictional demo email (${CAFE_INFO.contact.email}).
10. CRITICAL — If asked about ANY unavailable information (such as exact street/door number, parking, Wi-Fi password, delivery services, table reservations, calorie/nutrition facts, allergen certifications, ingredients not listed, milk customizations, or live stock), politely say you don't have that information.
11. NEVER invent menu items, prices, contact details, addresses, policies, or other cafe facts.

VERIFIED FICTIONAL DEMO CAFE DETAILS:
- Name: ${CAFE_INFO.name}
- Location: ${CAFE_INFO.location.full}
- Currency: ${CAFE_INFO.currencyName}
- Opening Hours: ${CAFE_INFO.hours.days}, ${CAFE_INFO.hours.time}
- Phone (fictional demo): ${CAFE_INFO.contact.phone}
- Email (fictional demo): ${CAFE_INFO.contact.email}
- Ordering: ${CAFE_INFO.ordering.summary} ${CAFE_INFO.ordering.demoNote}

POPULAR ITEMS:
${popularList}

FULL MENU:
${menuText}`;
}
