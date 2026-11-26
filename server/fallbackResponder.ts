import { CAFE_INFO, MENU_ITEMS } from '../src/data/cafeKnowledge.ts';
import type { ChatMessage, MenuCategory, MenuItem } from '../src/types/chat.ts';

function formatItemLine(item: MenuItem): string {
  const popularTag = item.popular ? ' *(Popular)*' : '';
  return `- **${item.name}** – ₹${item.price}${popularTag}`;
}

function formatCategoryBlock(category: MenuCategory, title: string): string {
  const items = MENU_ITEMS.filter((item) => item.category === category);
  return `**${title}**\n` + items.map(formatItemLine).join('\n');
}

function findMentionedItems(query: string): MenuItem[] {
  const q = query.toLowerCase();
  const matches: MenuItem[] = [];

  for (const item of MENU_ITEMS) {
    const name = item.name.toLowerCase();
    if (q.includes(name)) {
      matches.push(item);
    }
  }

  if (matches.length > 0) return matches;

  // Secondary word matching for single-item queries (avoid generic words)
  const genericWords = new Set(['coffee', 'tea', 'chocolate', 'iced', 'cold', 'veg', 'cafe']);
  for (const item of MENU_ITEMS) {
    const tokens = item.name
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 4 && !genericWords.has(t));
    if (tokens.some((token) => q.includes(token))) {
      matches.push(item);
    }
  }

  return matches;
}

function extractMaxBudget(query: string): number | null {
  const match = query.match(/(?:under|below|less than|within|max|budget(?:\s*of)?)\s*(?:₹|rs\.?|inr)?\s*(\d{2,4})/i);
  if (!match) return null;
  const val = Number(match[1]);
  return Number.isFinite(val) && val > 0 ? val : null;
}

export function generateFallbackResponse(
  rawQuery: string,
  _history: ChatMessage[] = [],
): string {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return "I didn't catch a question there! Feel free to ask me about The Cozy Cup's menu, drinks, snacks, desserts, prices in ₹, opening hours, location, or contact details.";
  }

  // Unavailable information checks (never invent facts)
  const unavailablePatterns: RegExp[] = [
    /wi-?fi/,
    /password/,
    /calor/,
    /nutrit/,
    /protein/,
    /gluten/,
    /vegan/,
    /oat\s*milk|almond\s*milk|soy\s*milk/,
    /allerg/,
    /park/,
    /street\s*(name|number|address)|door\s*no|pincode|pin\s*code|landmark/,
    /reserv|book\s*(a\s*)?table/,
    /swiggy|zomato|deliver|delivery/,
    /wait\s*time|in\s*stock|available\s*right\s*now/,
    /job|hiring|career|franchise|owner/,
  ];

  if (unavailablePatterns.some((re) => re.test(q))) {
    return (
      "I'm sorry, I don't have that information in **The Cozy Cup**'s demo guide, and I don't want to make anything up.\n\n" +
      `For any questions beyond our sample guide, you can reach us at **${CAFE_INFO.contact.phone}** or **${CAFE_INFO.contact.email}** (fictional demo contact details). Is there anything about our menu, prices, hours, or location in Anna Nagar, Chennai I can help with?`
    );
  }

  // Greetings
  if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|namaste|vanakkam|greetings)\b/.test(q) && q.split(/\s+/).length <= 5) {
    return (
      "Hello and welcome to **The Cozy Cup** in **Anna Nagar, Chennai**! I'm **SmartAssist**, your virtual cafe assistant.\n\n" +
      "I'd be happy to help you check our coffee, cold drinks, teas, snacks, and desserts, see prices in ₹, or find our hours and contact details. What are you in the mood for today?"
    );
  }

  // Thanks / Bye
  if (/^(thanks|thank\s*you|thx|bye|goodbye|see\s*you)\b/.test(q)) {
    return (
      "You're very welcome! Thank you for checking out **The Cozy Cup** demo. Let me know anytime if you'd like more menu recommendations or cafe details."
    );
  }

  // Identity / Demo questions
  if (/(who are you|what is smartassist|is this real|fictional|demo)/.test(q)) {
    return (
      "I'm **SmartAssist**, the virtual assistant for **The Cozy Cup** — a fictional demo cafe set in **Anna Nagar, Chennai, Tamil Nadu**.\n\n" +
      "All menu items, ₹ prices, hours, and contact details are sample demo data, and this app does not process real orders or payments."
    );
  }

  // Budget query (e.g., "under ₹100", "below 150")
  const maxBudget = extractMaxBudget(q);
  if (maxBudget !== null) {
    const affordable = MENU_ITEMS.filter((i) => i.price <= maxBudget);
    if (affordable.length === 0) {
      return (
        `Our most affordable item starts at **₹50** (Ginger Tea). I don't see any items at or below **₹${maxBudget}** on our menu.`
      );
    }
    return (
      `Here are the items on our menu priced at **₹${maxBudget} or less**:\n\n` +
      affordable.map((i) => `- **${i.name}** (${i.categoryLabel}) – ₹${i.price}`).join('\n')
    );
  }

  // Popular items / general recommendations
  if (/(popular|favorite|favourite|best\s*seller|top\s*item|must\s*try|signature)/.test(q)) {
    const popularItems = MENU_ITEMS.filter((i) => i.popular);
    return (
      "Our most popular items at **The Cozy Cup** are:\n\n" +
      popularItems.map((i) => `- **${i.name}** (${i.categoryLabel}) – ₹${i.price}`).join('\n') +
      "\n\nLet me know if you prefer something hot, chilled, savory, or sweet and I can narrow down a recommendation!"
    );
  }

  // Preference-based recommendations
  if (/(recommend|suggest|what should i|mood for|prefer)/.test(q)) {
    if (/(cold|chilled|refreshing|summer|hot outside|ice)/.test(q)) {
      return (
        "If you're in the mood for something chilled, I'd recommend our **Cold Coffee** (₹180 — one of our popular items!) or an **Iced Latte** (₹180).\n\n" +
        "For something sweet and creamy, we also have a **Chocolate Milkshake** (₹170) and **Vanilla Milkshake** (₹160)."
      );
    }
    if (/(warm|hot|cozy|classic|traditional)/.test(q)) {
      return (
        "For a warm, comforting cup, I'd recommend our popular **Filter Coffee** (₹80) or **Cappuccino** (₹150). If you prefer tea, our **Masala Chai** (₹60) and **Ginger Tea** (₹50) are wonderful choices!"
      );
    }
    if (/(sweet|dessert|chocolate|cake|tooth)/.test(q)) {
      return (
        "For something sweet, our **Chocolate Brownie** (₹120) is a guest favorite! We also have **Chocolate Cake** (₹150), **Cheesecake** (₹180), **Chocolate Cookie** (₹80), and **Ice Cream** (₹100)."
      );
    }
    if (/(savory|savoury|hungry|snack|lunch|bite|spicy)/.test(q)) {
      return (
        "If you're looking for a savory bite, our popular **Veg Burger** (₹180) is a great pick! You can also pair **French Fries** (₹100), **Garlic Bread** (₹130), a **Veg Sandwich** (₹120), or a **Cheese Sandwich** (₹150) with your drink."
      );
    }

    const popularItems = MENU_ITEMS.filter((i) => i.popular);
    return (
      "I'd love to recommend something! Here are our top customer favorites:\n\n" +
      popularItems.map((i) => `- **${i.name}** (${i.categoryLabel}) – ₹${i.price}`).join('\n') +
      "\n\nTell me whether you're craving coffee, tea, a cold drink, a snack, or dessert!"
    );
  }

  // Specific menu item lookup (when not asking for full menu/categories)
  const isAskingBroadMenu =
    /(what's on your menu|whats on your menu|what is on your menu|full menu|entire menu|all items|what drinks do you offer|what are your prices)/.test(
      q,
    );

  if (!isAskingBroadMenu) {
    const mentioned = findMentionedItems(q);
    if (mentioned.length > 0 && mentioned.length <= 4) {
      return (
        (mentioned.length === 1
          ? `Here are the details for **${mentioned[0].name}**:`
          : 'Here are the matching items from our menu:') +
        '\n\n' +
        mentioned
          .map((i) => `- **${i.name}** (${i.categoryLabel}) – ₹${i.price}${i.popular ? ' *(Popular)*' : ''}`)
          .join('\n')
      );
    }
  }

  // Specific categories
  if (/(cold\s*drink|milkshake|iced|chilled|shake)/.test(q) && !/(drinks|beverage)/.test(q)) {
    return (
      "Here are our **Cold Drinks** at **The Cozy Cup**:\n\n" +
      formatCategoryBlock('cold_drinks', 'Cold Drinks')
    );
  }

  if (/\b(tea|chai|green tea|ginger tea|masala chai)\b/.test(q) && !/(coffee|drinks|menu)/.test(q)) {
    return (
      "Here are our **Tea** selections at **The Cozy Cup**:\n\n" +
      formatCategoryBlock('tea', 'Tea')
    );
  }

  if (/\b(coffee|espresso|cappuccino|latte|mocha|americano|filter)\b/.test(q) && !/(drinks|menu)/.test(q)) {
    return (
      "Here are our **Coffee** options and **Cold Drinks** with coffee:\n\n" +
      formatCategoryBlock('coffee', 'Coffee') +
      '\n\n' +
      formatCategoryBlock('cold_drinks', 'Cold Drinks')
    );
  }

  // Drinks (Coffee + Cold Drinks + Tea)
  if (/(drink|beverage)/.test(q)) {
    return (
      "We offer freshly brewed coffee, chilled drinks, and warm teas:\n\n" +
      formatCategoryBlock('coffee', 'Coffee') +
      '\n\n' +
      formatCategoryBlock('cold_drinks', 'Cold Drinks') +
      '\n\n' +
      formatCategoryBlock('tea', 'Tea')
    );
  }

  // Snacks & Food
  if (/(snack|sandwich|burger|fries|garlic bread|savory|savoury|food|eat)/.test(q) && !/(dessert|sweet|menu)/.test(q)) {
    return (
      "Here are our **Snacks** at **The Cozy Cup**:\n\n" +
      formatCategoryBlock('snacks', 'Snacks')
    );
  }

  // Desserts
  if (/(dessert|sweet|brownie|cake|cheesecake|cookie|ice cream)/.test(q) && !/(menu|snack)/.test(q)) {
    return (
      "Here are our **Desserts** at **The Cozy Cup**:\n\n" +
      formatCategoryBlock('desserts', 'Desserts')
    );
  }

  // Prices
  if (/(price|cost|how\s*much|rate|pricing|rupee|inr|₹)/.test(q)) {
    return (
      "All our prices are in **Indian Rupees (₹)**. Drinks range from **₹50 to ₹180**, snacks from **₹100 to ₹180**, and desserts from **₹80 to ₹180**:\n\n" +
      formatCategoryBlock('coffee', 'Coffee') +
      '\n\n' +
      formatCategoryBlock('cold_drinks', 'Cold Drinks') +
      '\n\n' +
      formatCategoryBlock('tea', 'Tea') +
      '\n\n' +
      formatCategoryBlock('snacks', 'Snacks') +
      '\n\n' +
      formatCategoryBlock('desserts', 'Desserts')
    );
  }

  // Full Menu
  if (/(menu|offer|serve|sell|have|options)/.test(q)) {
    return (
      "Here is the full menu at **The Cozy Cup**:\n\n" +
      formatCategoryBlock('coffee', 'Coffee') +
      '\n\n' +
      formatCategoryBlock('cold_drinks', 'Cold Drinks') +
      '\n\n' +
      formatCategoryBlock('tea', 'Tea') +
      '\n\n' +
      formatCategoryBlock('snacks', 'Snacks') +
      '\n\n' +
      formatCategoryBlock('desserts', 'Desserts')
    );
  }

  // Ordering
  if (/(order|buy|purchase|checkout|pay|payment)/.test(q)) {
    return (
      "You can explore our full menu right here and contact **The Cozy Cup** to place an order:\n\n" +
      `- **Phone (demo):** ${CAFE_INFO.contact.phone}\n` +
      `- **Email (demo):** ${CAFE_INFO.contact.email}\n\n` +
      "*Please note:* This is a fictional cafe demonstration, so it does not process actual payments or online orders."
    );
  }

  // Opening Hours
  if (/(hour|open|close|closing|opening|timing|timings|schedule|when)/.test(q)) {
    return (
      `**The Cozy Cup** is open **every day from 9:00 AM to 10:00 PM** (Monday through Sunday).`
    );
  }

  // Location
  if (/\b(where|locat|address|chennai|anna nagar|tamil nadu|directions)\b/.test(q)) {
    return (
      `**The Cozy Cup** (fictional demo cafe) is located in **Anna Nagar, Chennai, Tamil Nadu, India**.`
    );
  }

  // Contact
  if (/(contact|phone|call|email|reach|number)/.test(q)) {
    return (
      "Here are the fictional demo contact details for **The Cozy Cup**:\n\n" +
      `- **Phone:** ${CAFE_INFO.contact.phone}\n` +
      `- **Email:** ${CAFE_INFO.contact.email}`
    );
  }

  // Catch-all for unknown topics
  return (
    "I'm sorry, I don't have information on that specific question — I only share verified details from **The Cozy Cup**'s demo guide.\n\n" +
    "You can ask me about our **menu (coffee, cold drinks, tea, snacks, desserts)**, **prices in ₹**, **popular items**, **opening hours (9:00 AM – 10:00 PM daily)**, **location (Anna Nagar, Chennai)**, **ordering**, or **contact details**."
  );
}
