/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies /api/movies route
 * Description: This API route handles reading all movies and adding a new movie.
 * Input: GET takes no input; POST takes a JSON body with title, actors, release_year and an optional image_url.
 * Processing: GET selects every row from the Supabase "movies" table sorted by release year; POST validates
 * the body with movieSchema (zod) and inserts it into the table.
 * Output: GET returns the list of movies as JSON; POST returns the newly created movie with status 201,
 * or an error message with status 400 (invalid data) or 500 (database error).
 */
import { supabase } from "@/lib/supabase";
import { movieSchema } from "@/schemas/movies";

// ----- GET: return all movies -----
export const GET = async () => {
  const { data, error } = await supabase
    .from("movies")
    .select("*")
    .order("release_year");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
};

// ----- POST: validate and insert a new movie -----
export const POST = async (request: Request) => {
  const body = await request.json();
  const result = movieSchema.safeParse(body);

  if (!result.success) {
    return Response.json({ error: result.error.issues[0].message }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("movies")
    .insert(result.data)
    .select()
    .single();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data, { status: 201 });
};
