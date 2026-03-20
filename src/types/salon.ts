export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Service {
  title: string;
  description: string;
  price: string;
  icon: string;
}

export interface GalleryItem {
  image: Image;
  caption?: string;
}

export interface Review {
  quote: string;
  author: string;
  service: string;
  rating: number;
}

export interface AboutSection {
  bio: string;
  image: Image;
  stats: { value: string; label: string }[];
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  hours: { days: string; time: string }[];
  instagram?: string;
}

export interface SEOConfig {
  title: string;
  description: string;
}

export interface SalonData {
  name: string;
  tagline: string;
  siteUrl: string;
  heroImage: Image;
  about: AboutSection;
  services: Service[];
  gallery: GalleryItem[];
  reviews: Review[];
  contact: ContactInfo;
  seo: SEOConfig;
}
