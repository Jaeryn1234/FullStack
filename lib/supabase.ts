/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Supabase client
 * Description: This file creates the single Supabase client used by the API routes to talk to the database.
 * Input: the Supabase URL and publishable key read from the environment variables in .env.local.
 * Processing: createClient connects to the Supabase project using those values.
 * Output: it exports the "supabase" client so other files can query the movies table.
 */
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);