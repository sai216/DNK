import { FlowerProduct, NavItem, Testimonial, Page, ServiceType, SiteTheme } from './types';

export const FLOWER_PRODUCTS: FlowerProduct[] = [
  {
    id: '1',
    name: 'Rose & Lily Celebration',
    srp: 44.99,
    price: 35.99,
    image: './images/Flower1.jpg',
    bestSeller: true,
    category: 'Occasion'
  },
  {
    id: '2',
    name: 'How Sweet It Is',
    srp: 39.99,
    price: 31.99,
    image: './images/Flower2.jpg',
    category: 'Everyday'
  },
  {
    id: '3',
    name: 'Raspberries & Crème',
    srp: 59.99,
    price: 47.99,
    image: './images/Flower3.jpg',
    category: 'Luxury'
  },
  {
    id: '4',
    name: 'You Are My Heart',
    srp: 59.99,
    price: 47.99,
    image: './images/Flower4.jpg',
    category: 'Romance'
  },
  {
    id: '5',
    name: 'Sunflower Fields',
    srp: 49.99,
    price: 39.99,
    image: './images/Flower5.jpg',
    category: 'Seasonal'
  },
  {
    id: '6',
    name: 'Morning Serenity',
    srp: 54.99,
    price: 43.99,
    image: './images/Flower6.jpg',
    category: 'Spring'
  },
  {
    id: '7',
    name: 'Garden of Love',
    srp: 69.99,
    price: 54.99,
    image: './images/Flower7.jpg',
    category: 'Wedding'
  },
  {
    id: '8',
    name: 'Petal Soft Mix',
    srp: 44.99,
    price: 35.99,
    image: './images/Flower8.jpg',
    category: 'Occasion'
  }
];

export const GIFT_PRODUCTS: FlowerProduct[] = [
  {
    id: '9',
    name: 'Luxury Candle Set',
    srp: 49.99,
    price: 45.99,
    image: './images/Gift1.jpg',
    category: 'Gifts'
  },
  {
    id: '10',
    name: 'Rose Quartz Diffuser',
    srp: 39.99,
    price: 35.99,
    image: './images/Gift2.jpg',
    category: 'Gifts'
  },
  {
    id: '11',
    name: 'Silk Pillowcase',
    srp: 35.99,
    price: 29.99,
    image: './images/Gift3.jpg',
    category: 'Gifts'
  },
  {
    id: '12',
    name: 'Spa Gift Basket',
    srp: 64.99,
    price: 55.99,
    image: './images/Gift4.jpg',
    category: 'Gifts'
  },
  {
    id: '13',
    name: 'Personalized Vase',
    srp: 44.99,
    price: 39.99,
    image: './images/Gift5.jpg',
    category: 'Gifts'
  },
  {
    id: '14',
    name: 'Scented Bath Bombs',
    srp: 29.99,
    price: 24.99,
    image: './images/Gift6.jpg',
    category: 'Gifts'
  },
  {
    id: '15',
    name: 'Floral Print Throw Pillow',
    srp: 39.99,
    price: 32.99,
    image: './images/Gift7.jpg',
    category: 'Gifts'
  },
  {
    id: '16',
    name: 'Monogrammed Tote Bag',
    srp: 54.99,
    price: 44.99,
    image: './images/Gift8.jpg',
    category: 'Gifts'
  },
  {
    id: '17',
    name: 'Lavender Hand Cream Set',
    srp: 34.99,
    price: 28.99,
    image: './images/Gift9.jpg',
    category: 'Gifts'
  },
  {
    id: '18',
    name: 'Crystal Jewelry Box',
    srp: 59.99,
    price: 49.99,
    image: './images/Gift10.jpg',
    category: 'Gifts'
  },
  {
    id: '19',
    name: 'Wooden Flower Box',
    srp: 39.99,
    price: 34.99,
    image: './images/Gift11.jpg',
    category: 'Gifts'
  },
  {
    id: '20',
    name: 'Premium Tea Collection',
    srp: 44.99,
    price: 38.99,
    image: './images/Gift12.jpg',
    category: 'Gifts'
  },
  {
    id: '21',
    name: 'Floral Embroidered Clutch',
    srp: 54.99,
    price: 43.99,
    image: './images/Gift13.jpg',
    category: 'Gifts'
  },
  {
    id: '22',
    name: 'Decorative Wall Mirror',
    srp: 59.99,
    price: 52.99,
    image: './images/Gift14.jpg',
    category: 'Gifts'
  },
  {
    id: '23',
    name: 'Personalized Photo Frame',
    srp: 44.99,
    price: 36.99,
    image: './images/Gift15.jpg',
    category: 'Gifts'
  },
  {
    id: '24',
    name: 'Aromatherapy Essential Oils',
    srp: 39.99,
    price: 31.99,
    image: './images/Gift16.jpg',
    category: 'Gifts'
  },
  {
    id: '25',
    name: 'Silk Sleep Mask',
    srp: 29.99,
    price: 22.99,
    image: './images/Gift17.jpg',
    category: 'Gifts'
  },
  {
    id: '26',
    name: 'Luxury Gift Hamper',
    srp: 89.99,
    price: 79.99,
    image: './images/Gift18.jpg',
    category: 'Gifts'
  },
  {
    id: '27',
    name: 'Pressed Flower Art Print',
    srp: 34.99,
    price: 27.99,
    image: './images/Gift19.jpg',
    category: 'Gifts'
  },
  {
    id: '28',
    name: 'Personalized Candle',
    srp: 39.99,
    price: 33.99,
    image: './images/Gift20.jpg',
    category: 'Gifts'
  },
  {
    id: '29',
    name: 'Marble Desk Organizer',
    srp: 49.99,
    price: 41.99,
    image: './images/Gift21.jpg',
    category: 'Gifts'
  },
  {
    id: '30',
    name: 'Luxury Soaps Gift Set',
    srp: 54.99,
    price: 46.99,
    image: './images/Gift22.jpg',
    category: 'Gifts'
  },
  {
    id: '31',
    name: 'Floral Tea Infuser',
    srp: 34.99,
    price: 26.99,
    image: './images/Gift23.jpg',
    category: 'Gifts'
  },
  {
    id: '32',
    name: 'Beaded Jewelry Set',
    srp: 59.99,
    price: 50.99,
    image: './images/Gift24.jpg',
    category: 'Gifts'
  },
  {
    id: '33',
    name: 'Rustic Flower Vase',
    srp: 44.99,
    price: 35.99,
    image: './images/Gift25.jpg',
    category: 'Gifts'
  },
  {
    id: '34',
    name: 'Engraved Jewelry Box',
    srp: 64.99,
    price: 54.99,
    image: './images/Gift26.jpg',
    category: 'Gifts'
  },
  {
    id: '35',
    name: 'Botanical Scented Sachets',
    srp: 24.99,
    price: 19.99,
    image: './images/Gift27.jpg',
    category: 'Gifts'
  },
  {
    id: '36',
    name: 'Premium Makeup Brush Set',
    srp: 54.99,
    price: 47.99,
    image: './images/Gift28.jpg',
    category: 'Gifts'
  },
  {
    id: '37',
    name: 'Glass Succulent Planter',
    srp: 34.99,
    price: 29.99,
    image: './images/Gift29.jpg',
    category: 'Gifts'
  },
  {
    id: '38',
    name: 'Embroidered Handkerchief Set',
    srp: 44.99,
    price: 34.99,
    image: './images/Gift30.jpg',
    category: 'Gifts'
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: Page.HOME },
  { label: 'About us', href: '#about', id: Page.ABOUT },
  { label: 'Shop', href: '#shop', id: Page.SHOP },
  { 
    label: 'Services', 
    href: '#services',
    id: Page.SERVICES,
    children: [
      { label: 'Weddings', href: '#weddings', id: 'weddings' },
      { label: 'Corporate', href: '#corporate', id: 'corporate' },
      { label: 'Events', href: '#events', id: 'events' },
      { label: 'EVENT productions', href: '#productions', id: 'productions' as ServiceType },
      { label: 'Rentals', href: '#rentals', id: 'rentals' },
      { label: 'Balloon Setup', href: '#balloon', id: 'balloon' as ServiceType }
    ]
  },
  { label: 'Gallery', href: '#gallery', id: Page.GALLERY },
  { label: 'Contact', href: '#contact', id: Page.CONTACT }
];

export const SITE_THEMES: Record<string, SiteTheme> = {
  valentines: {
    name: 'Valentines',
    heroImage: './images/Flower9.jpg',
    primaryColor: '#e11d48',
    accentColor: '#fecdd3',
    greeting: 'Romance is in the Air',
    scriptText: "Valentine's Day"
  },
  spring: {
    name: 'Spring',
    heroImage: './images/Flower10.jpg',
    primaryColor: '#d4a5a5', 
    accentColor: '#fdfcfb',
    greeting: 'Bespoke Blossoms For',
    scriptText: 'Spring Beauty'
  },
  holiday: {
    name: 'Holiday',
    heroImage: './images/Flower11.jpg',
    primaryColor: '#991b1b',
    accentColor: '#fef3c7',
    greeting: 'Celebrate the Season',
    scriptText: 'Holiday Magic'
  },
  default: {
    name: 'Everyday',
    heroImage: './images/Flower10.jpg',
    primaryColor: '#d4a5a5',
    accentColor: '#fdfcfb',
    greeting: 'Artisan Designs For',
    scriptText: 'Special Moments'
  }
};

export const getCurrentTheme = (): SiteTheme => {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  if (month === 1 && day <= 15) return SITE_THEMES.valentines;
  if (month === 11) return SITE_THEMES.holiday;
  if (month >= 2 && month <= 4) return SITE_THEMES.spring;

  return SITE_THEMES.default;
};

export const isValentinesDay = (): boolean => {
  // Temporarily return true for testing
  return true;
  // const now = new Date();
  // const month = now.getMonth();
  // return month === 1; // Month 1 is February
};

export const RENTAL_ITEMS = [
  "Flowers (different Colors but mostly white)",
  "Candelabras",
  "4 Bridal Sofas",
  "Bridal Tables",
  "Floral and Greenery Backdrops",
  "Gold Metal Backdrop",
  "Foam Board Backdrops",
  "White and mirror Pedestals",
  "8 Different Types Charger Plates",
  "Table linens",
  "Napkin",
  "Flower Stands",
  "Cake tables",
  "Gold forks and knives",
  "Table numbers",
  "Candle Holders",
  "Candle Votives",
  "Fake Candles",
  "White Flower Stands",
  "Chair Covers",
  "Tall Floral Stand Backdrop",
  "Long Floral Garlands",
  "Sets of Bridal Chairs",
  "Floral Trees",
  "Pipes and Drapes",
  "Napkin Rings",
  "Event Lanterns",
  "Floral Vases",
  "Candle Vases",
  "Balloon Blowing Machine",
  "Balloon Sealer Machine"
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Bride',
    content: "DNK GlamEvents made our wedding absolutely flawless. The floral design was exactly what I dreamed of and more!",
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Corporate Client',
    content: "We use them for all our holiday parties. The attention to detail and professional touch of glam is unmatched.",
    rating: 5
  },
  {
    id: '3',
    name: 'Emily Thompson',
    role: 'Mother of the Bride',
    content: "Cindy and her team are amazing. They took the stress out of the entire event planning process.",
    rating: 5
  },
  {
    id: '4',
    name: 'David Wilson',
    role: 'Groom',
    content: "The sweetheart area was a showstopper. Our guests couldn't stop talking about the floral backdrops.",
    rating: 5
  },
  {
    id: '5',
    name: 'Jessica Ramos',
    role: 'Event Host',
    content: "Passionate, unique, and professional. They truly know how to create beautiful memories.",
    rating: 5
  }
];

export const GALLERY_IMAGES = [
  './images/Flower10.jpg',
  './images/Flower11.jpg',
  './images/Flower12.jpg',
  './images/Flower13.jpg',
  './images/Flower14.jpg',
  './images/Flower15.jpg',
  './images/Flower16.jpg',
  './images/Flower17.jpg',
  './images/Flower18.jpg'
];