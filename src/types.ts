import { LucideIcon } from 'lucide-react';

export interface Property {
  id: string;
  title: string;
  location: string;
  address: string;
  price: string;
  image: string;
  tag?: string;
  specs: {
    area: string;
    beds: string;
    baths?: string;
    parking?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
}
