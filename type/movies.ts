/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Movie type
 * Description: This file defines the Movie interface that describes one row of the Supabase "movies" table.
 * Input: none; it is a TypeScript type only.
 * Processing: TypeScript uses it to check that movie data passed between components and the API has the right fields.
 * Output: it exports the Movie type with id, title, actors, release_year and image_url.
 */
export interface Movie {
    id: number;
    title: string;
    actors: string;
    release_year: number;
    image_url: string | null; // link to the poster picture; null or "" when there is none
}