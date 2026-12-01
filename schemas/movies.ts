/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Movie validation schema
 * Description: This file defines the zod schema used to validate movie data on both the form and the API.
 * Input: an object with a title, actors, release_year and an optional image_url.
 * Processing: zod checks that the title is 1-100 characters, actors is not empty, the release year
 * is a number of 1900 or later, and the picture link is either empty, a valid http/https address, or a
 * path to an image in the public folder (e.g. /posters/titanic.jpg).
 * Output: it exports movieSchema for validation and the MovieZodForm type that describes valid form data.
 */
import { z } from "zod";


export const movieSchema = z.object({
    title: z
        .string()
        .min(1, { error: "Min 1 character for the title" })
        .max(100, { error: "Title cannot be more than 100 characters" }),
    actors: z
        .string()
        .min(1, { error: "Min 1 character for the actor" }),
    release_year: z
        .number()
        .min(1900),
   
    image_url: z
        .union(
            [
                z.url({ protocol: /^https?$/ }),
                z.string().regex(/^\/[^/]/), 
                z.literal(""),
            ],
            { error: "Enter a picture link that starts with https:// or a path like /posters/movie.jpg" }
        )
        .optional(),
});

export type MovieZodForm = z.infer<typeof movieSchema>;
