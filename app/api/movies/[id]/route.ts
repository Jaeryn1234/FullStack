/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies /api/movies/[id] route
 * Description: This API route handles updating and deleting a single movie by its id.
 * Input: the movie id comes from the URL; PATCH also takes a JSON body with title, actors, release_year
 * and an optional image_url.
 * Processing: PATCH validates the body with movieSchema (zod) and updates the matching row in Supabase;
 * DELETE removes the matching row from the "movies" table.
 * Output: PATCH returns the updated movie and DELETE returns a confirmation message, or an error message
 * with status 400 (invalid data), 404 (no movie with that id) or 500 (database error).
 */
import { supabase } from "@/lib/supabase";
import { movieSchema } from "@/schemas/movies";

interface RouteProps {
  params: Promise<{ id: string }>;
}

// ----- PATCH: validate and update one movie -----
export const PATCH = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const body = await request.json();
  const result = movieSchema.safeParse(body);

  if (!result.success) {
    return Response.json({ error: result.error.issues[0].message }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("movies")
    .update(result.data)
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  if (data.length === 0) {
    return Response.json({ error: "No movie with that id." }, { status: 404 });
  }

  return Response.json(data[0]);
};

// ----- DELETE: remove one movie -----
export const DELETE = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const { data, error } = await supabase
    .from("movies")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  if (data.length === 0) {
    return Response.json({ error: "No movie with that id." }, { status: 404 });
  }

  return Response.json({ message: "Deleted." });
};
