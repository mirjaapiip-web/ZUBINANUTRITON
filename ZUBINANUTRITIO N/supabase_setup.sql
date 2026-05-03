-- Supabase Setup Script for ZUBINANUTRITION

-- Create the articles table
CREATE TABLE IF NOT EXISTS public.articles (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  content text NOT NULL,
  image text NOT NULL,
  category text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Create policies

-- 1. Allow everyone to read articles (for the public homepage)
CREATE POLICY "Allow public read access" 
  ON public.articles 
  FOR SELECT 
  USING (true);

-- 2. Allow anonymous users to insert, update, and delete (for the admin page without auth)
-- NOTE: In a production environment, you should add Authentication to your admin page
-- and only allow authenticated admins to modify the articles.
CREATE POLICY "Allow public insert access" 
  ON public.articles 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Allow public update access" 
  ON public.articles 
  FOR UPDATE 
  USING (true);

CREATE POLICY "Allow public delete access" 
  ON public.articles 
  FOR DELETE 
  USING (true);
