/*
  # Portfolio Database Schema

  ## Overview
  This migration creates the complete database schema for a mobile developer portfolio website.

  ## New Tables

  ### 1. `projects`
  Stores portfolio projects with details about mobile applications developed.
  - `id` (uuid, primary key) - Unique identifier for each project
  - `title` (text) - Project/app name
  - `description` (text) - Detailed project description
  - `short_description` (text) - Brief summary for cards
  - `category` (text) - iOS, Android, React Native, Flutter, etc.
  - `tech_stack` (text array) - Technologies and frameworks used
  - `app_store_url` (text) - Link to iOS App Store
  - `play_store_url` (text) - Link to Google Play Store
  - `github_url` (text) - Link to GitHub repository
  - `image_url` (text) - Main project screenshot/mockup
  - `gallery_urls` (text array) - Additional project images
  - `features` (text array) - Key features list
  - `downloads` (integer) - Number of downloads
  - `rating` (numeric) - App rating out of 5
  - `display_order` (integer) - Order for displaying projects
  - `is_featured` (boolean) - Highlight special projects
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `skills`
  Contains technical skills and proficiencies.
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Skill/technology name
  - `category` (text) - iOS, Android, Cross-platform, Backend, Tools, etc.
  - `proficiency_level` (integer) - Skill level 1-10
  - `years_experience` (integer) - Years working with this technology
  - `icon_name` (text) - Icon identifier for display
  - `display_order` (integer) - Order for displaying skills
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. `experience`
  Work experience and professional history.
  - `id` (uuid, primary key) - Unique identifier
  - `company` (text) - Company name
  - `position` (text) - Job title/role
  - `location` (text) - Job location
  - `start_date` (date) - Employment start date
  - `end_date` (date) - Employment end date (null if current)
  - `is_current` (boolean) - Whether this is current position
  - `description` (text) - Role description
  - `achievements` (text array) - Key accomplishments
  - `technologies` (text array) - Technologies used in this role
  - `company_logo_url` (text) - Company logo image
  - `display_order` (integer) - Order for displaying experience
  - `created_at` (timestamptz) - Record creation timestamp

  ### 4. `testimonials`
  Client testimonials and reviews.
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Reviewer name
  - `position` (text) - Reviewer job title
  - `company` (text) - Reviewer company
  - `content` (text) - Testimonial text
  - `rating` (integer) - Rating out of 5
  - `avatar_url` (text) - Reviewer profile picture
  - `project_reference` (text) - Related project name
  - `display_order` (integer) - Order for displaying testimonials
  - `is_visible` (boolean) - Whether to show this testimonial
  - `created_at` (timestamptz) - Record creation timestamp

  ### 5. `contact_submissions`
  Contact form submissions from visitors.
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Sender name
  - `email` (text) - Sender email
  - `project_type` (text) - Type of project inquiry
  - `message` (text) - Message content
  - `is_read` (boolean) - Whether message has been read
  - `created_at` (timestamptz) - Submission timestamp

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Public read access for portfolio data (projects, skills, experience, testimonials)
  - No public write access to prevent unauthorized modifications
  - Contact submissions are write-only for anonymous users, read-only for authenticated users
  - All tables protected with appropriate RLS policies

  ## Important Notes
  1. Portfolio content tables (projects, skills, experience, testimonials) are publicly readable
  2. Only authenticated users (portfolio owner) can modify portfolio content
  3. Contact form allows anonymous submissions but only owner can read them
  4. All tables use UUID primary keys for better security and scalability
  5. Timestamps are automatically managed with default values
*/

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  short_description text NOT NULL,
  category text NOT NULL,
  tech_stack text[] DEFAULT '{}',
  app_store_url text,
  play_store_url text,
  github_url text,
  image_url text,
  gallery_urls text[] DEFAULT '{}',
  features text[] DEFAULT '{}',
  downloads integer DEFAULT 0,
  rating numeric(2,1),
  display_order integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  proficiency_level integer NOT NULL CHECK (proficiency_level >= 1 AND proficiency_level <= 10),
  years_experience integer DEFAULT 0,
  icon_name text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create experience table
CREATE TABLE IF NOT EXISTS experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company text NOT NULL,
  position text NOT NULL,
  location text,
  start_date date NOT NULL,
  end_date date,
  is_current boolean DEFAULT false,
  description text,
  achievements text[] DEFAULT '{}',
  technologies text[] DEFAULT '{}',
  company_logo_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  position text,
  company text,
  content text NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  avatar_url text,
  project_reference text,
  display_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  project_type text,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for projects (public read, authenticated write)
CREATE POLICY "Projects are publicly readable"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for skills (public read, authenticated write)
CREATE POLICY "Skills are publicly readable"
  ON skills FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert skills"
  ON skills FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update skills"
  ON skills FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete skills"
  ON skills FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for experience (public read, authenticated write)
CREATE POLICY "Experience is publicly readable"
  ON experience FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert experience"
  ON experience FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update experience"
  ON experience FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete experience"
  ON experience FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for testimonials (public read visible ones, authenticated full access)
CREATE POLICY "Visible testimonials are publicly readable"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

CREATE POLICY "Authenticated users can insert testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete testimonials"
  ON testimonials FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for contact_submissions (anonymous insert, authenticated read)
CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contact submissions"
  ON contact_submissions FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete contact submissions"
  ON contact_submissions FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_is_featured ON projects(is_featured);
CREATE INDEX IF NOT EXISTS idx_projects_display_order ON projects(display_order);
CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_display_order ON skills(display_order);
CREATE INDEX IF NOT EXISTS idx_experience_is_current ON experience(is_current);
CREATE INDEX IF NOT EXISTS idx_experience_display_order ON experience(display_order);
CREATE INDEX IF NOT EXISTS idx_testimonials_is_visible ON testimonials(is_visible);
CREATE INDEX IF NOT EXISTS idx_testimonials_display_order ON testimonials(display_order);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_is_read ON contact_submissions(is_read);