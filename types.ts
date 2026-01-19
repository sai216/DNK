export interface FlowerProduct {
  id: string;
  name: string;
  srp: number;
  price: number;
  image: string;
  bestSeller?: boolean;
  category: string;
}

export interface NavItem {
  label: string;
  href: string;
  id?: Page;
  children?: { label: string; href: string; id?: ServiceType }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface SiteTheme {
  name: string;
  heroImage: string;
  primaryColor: string;
  accentColor: string;
  greeting: string;
  scriptText: string;
}

export type ServiceType = 'weddings' | 'corporate' | 'events' | 'productions' | 'rentals' | 'balloon';

export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  SHOP = 'shop',
  GALLERY = 'gallery',
  SERVICES = 'services',
  CONTACT = 'contact'
}