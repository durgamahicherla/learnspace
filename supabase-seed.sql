-- Run this in your Supabase SQL Editor to set up the courses table

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Allow public read (for demo; restrict in production)
CREATE POLICY "Public read courses"
  ON courses FOR SELECT
  USING (true);

-- Seed data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns',  75, 'Code'),
  ('Python for Data Science',  42, 'Database'),
  ('UI/UX Fundamentals',       90, 'Palette'),
  ('Machine Learning Basics',  28, 'Cpu');
