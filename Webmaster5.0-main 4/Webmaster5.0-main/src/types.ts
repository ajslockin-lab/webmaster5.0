import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export type Category = 'All' | 'Food' | 'Health' | 'Housing' | 'Education' | 'Events' | 'Legal';

export interface Resource {
  id: number;
  name: string;
  category: Category;
  description: string;
  address: string;
  phone: string;
  website: string;
  featured?: boolean;
  tags: string[];
  hours?: string;
  email?: string;
  lat?: number;
  lng?: number;
}

export interface WizardStep {
  id: number;
  question: string;
  options: { label: string; value: string; icon: LucideIcon }[];
}