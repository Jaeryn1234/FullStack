import {z} from "zod";

export const movieSchema = z.object({
    title: z
        .string()
        .min(1, {error: "Min 1 character for the title"})
        .max(100, {error: "Title cannot be more than 100 characters"}),
    actors: z
       .string()
       .min(1, { error: "Min 1 character for the actor"}),
    release_year: z
        .number()
        .min(1900)
});

export type MovieZodForm = z.infer<typeof movieSchema>;
