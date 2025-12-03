import { LucideIcon } from 'lucide-react';

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface Plan {
  id: string;
  name: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
}