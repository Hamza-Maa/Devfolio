import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Project {
  id: string;
  title: string;
  description: string;
  short_description: string;
  category: string;
  tech_stack: string[];
  app_store_url?: string;
  play_store_url?: string;
  github_url?: string;
  image_url?: string;
  gallery_urls: string[];
  features: string[];
  downloads: number;
  rating?: number;
  display_order: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency_level: number;
  years_experience: number;
  icon_name?: string;
  display_order: number;
  created_at: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location?: string;
  start_date: string;
  end_date?: string;
  is_current: boolean;
  description?: string;
  achievements: string[];
  technologies: string[];
  company_logo_url?: string;
  display_order: number;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  position?: string;
  company?: string;
  content: string;
  rating?: number;
  avatar_url?: string;
  project_reference?: string;
  display_order: number;
  is_visible: boolean;
  created_at: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  project_type?: string;
  message: string;
}
