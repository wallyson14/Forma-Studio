export interface Project {
  title: string;
  stack: string[];
  category: string;
  color: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  stars: number;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface Service {
  title: string;
  desc: string;
  tags: string[];
  accent: string;
}