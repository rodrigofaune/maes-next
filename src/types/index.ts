// Type definitions for MAES Ingeniería

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  submenu?: { label: string; href: string }[];
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  content: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormResponse {
  success: boolean;
  message?: string;
  error?: string;
}
