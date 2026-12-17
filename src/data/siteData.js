export const imagePaths = {
  hero: "/images/hero.jpg",
  heroWebp: "/images/hero.webp",
  story: "/images/story.jpg",
  croissant: "/images/croissant.jpg",
  sourdough: "/images/sourdough.jpg",
  cinnamon: "/images/cinnamon.jpg",
  coldbrew: "/images/coldbrew.jpg",
  gallery: [1, 2, 3, 4, 5, 6].map((number) => `/images/gallery-${number}.jpg`),
};

export const brand = {
  name: "Crumb & Kettle",
  tagline: "Slow coffee. Fresh bread. Baked before sunrise.",
  location: "Bandra West, Mumbai",
};

export const nav = [
  { id: "story", label: "Our story", href: "#story" },
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "visit", label: "Visit us", href: "#visit" },
];

export const contact = {
  whatsappNumber: "91XXXXXXXXXX",
  whatsappMessage: "Hi Crumb & Kettle, I'd like to order...",
  phone: "+91 98XXX XXXXX",
  email: "hello@crumbandkettle.demo",
  instagram: "@crumbandkettle",
  address: "Address placeholder, Bandra West, Mumbai.",
  hours: "Monday-Sunday, 8:00 AM - 10:00 PM",
};

export function getWhatsAppUrl(message = contact.whatsappMessage) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const signature = [
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    price: 210,
    description: "Golden, flaky layers with a delicate almond filling.",
    image: imagePaths.croissant,
  },
  {
    id: "sourdough-loaf",
    name: "Sourdough Loaf",
    price: 280,
    description: "Naturally fermented with a crisp crust and soft centre.",
    image: imagePaths.sourdough,
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    price: 190,
    description: "Soft, buttery spirals finished with warm cinnamon.",
    image: imagePaths.cinnamon,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    price: 220,
    description: "Slow-steeped coffee, smooth and naturally refreshing.",
    image: imagePaths.coldbrew,
  },
];

export const menu = [
  {
    id: "coffee",
    name: "Coffee",
    items: [
      { id: "espresso", name: "Espresso", price: 150 },
      { id: "cappuccino", name: "Cappuccino", price: 190 },
      { id: "flat-white", name: "Flat White", price: 210 },
      { id: "filter-coffee", name: "Filter Coffee", price: 140 },
      { id: "cold-brew", name: "Cold Brew", price: 220 },
      { id: "hazelnut-latte", name: "Hazelnut Latte", price: 240 },
    ],
  },
  {
    id: "bakery",
    name: "Bakery",
    items: [
      { id: "sourdough-loaf", name: "Sourdough Loaf", price: 280 },
      { id: "butter-croissant", name: "Butter Croissant", price: 170, tags: ["Veg"] },
      { id: "almond-croissant", name: "Almond Croissant", price: 210, tags: ["Veg"] },
      { id: "cinnamon-roll", name: "Cinnamon Roll", price: 190, tags: ["Veg"] },
      {
        id: "banana-walnut-loaf",
        name: "Banana Walnut Loaf",
        price: 160,
        tags: ["Veg", "Contains Egg"],
      },
    ],
  },
  {
    id: "brunch",
    name: "Brunch",
    items: [
      { id: "avocado-toast", name: "Avocado Toast on Sourdough", price: 340 },
      { id: "eggs-on-toast", name: "Eggs on Toast", price: 260, tags: ["Contains Egg"] },
      {
        id: "mushroom-cheese-toastie",
        name: "Mushroom Cheese Toastie",
        price: 290,
        tags: ["Veg"],
      },
      {
        id: "chicken-pesto-sandwich",
        name: "Chicken Pesto Sandwich",
        price: 360,
        tags: ["Non-Veg"],
      },
    ],
  },
  {
    id: "cold-drinks",
    name: "Cold Drinks",
    items: [
      { id: "iced-americano", name: "Iced Americano", price: 180 },
      { id: "iced-latte", name: "Iced Latte", price: 230 },
      { id: "mango-cold-brew-tonic", name: "Mango Cold Brew Tonic", price: 250 },
      { id: "lemon-mint-cooler", name: "Lemon Mint Cooler", price: 160 },
    ],
  },
];

export const story = {
  heading: "Good bread takes time.",
  lines: [
    "Our sourdough starters are nurtured every day.",
    "Our coffee is roasted in small batches.",
    "And our ovens begin working long before the city wakes up.",
  ],
  annotation: "baked fresh daily",
  image: imagePaths.story,
};

export const gallery = [
  { id: "gallery-1", src: imagePaths.gallery[0], alt: "Fresh croissants" },
  { id: "gallery-2", src: imagePaths.gallery[1], alt: "Coffee being prepared" },
  { id: "gallery-3", src: imagePaths.gallery[2], alt: "Sourdough bread" },
  { id: "gallery-4", src: imagePaths.gallery[3], alt: "CafÃƒÆ’Ã‚Â© interior" },
  { id: "gallery-5", src: imagePaths.gallery[4], alt: "Cinnamon rolls" },
  { id: "gallery-6", src: imagePaths.gallery[5], alt: "Cold drinks" },
];

export const reviews = [
  {
    id: "review-sourdough",
    quote: "The sourdough alone is worth the trip.",
    author: "Sample customer",
  },
  {
    id: "review-filter",
    quote: "Cosy spot, great filter coffee, never too crowded.",
    author: "Sample customer",
  },
  {
    id: "review-whatsapp",
    quote: "Order on WhatsApp was quick and the croissants were still warm.",
    author: "Sample customer",
  },
];
