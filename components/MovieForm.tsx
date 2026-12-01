/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies MovieForm component
 * Description: This reusable form is used both to add a new movie and to edit an existing one.
 * Input: the user enters a title, actors, release year and an optional picture link; an optional "movie" prop
 * pre-fills the form for editing.
 * Processing: react-hook-form collects the values and zod (movieSchema) validates them, then the form sends
 * a POST request to /api/movies when adding, or a PATCH request to /api/movies/[id] when editing.
 * Output: field-level error messages or a server error are shown if something is wrong; otherwise the saved
 * movie returned by the API is passed to onSave so the parent can update the page.
 */
"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { movieSchema, MovieZodForm } from "@/schemas/movies";
import { Movie } from "@/data/movies";

interface MovieFormProps {
    movie?: Movie;                   // given when editing, left out when adding
    onSave: (movie: Movie) => void;  // the parent decides what happens after a successful save
    onHide: () => void;              // runs when Cancel is clicked
}

const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const MovieForm = ({ movie, onSave, onHide }: MovieFormProps) => {

    const [serverError, setServerError] = useState("");

    const isEditing = movie !== undefined;

  
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<MovieZodForm>({
        resolver: zodResolver(movieSchema),
        defaultValues: {
            title: movie?.title ?? "",
            actors: movie?.actors ?? "",
            release_year: movie?.release_year,
            image_url: movie?.image_url ?? "",
        },
    });

  
    const onSubmit: SubmitHandler<MovieZodForm> = async (data) => {
        setServerError("");

        // movie!.id: the "!" tells TypeScript movie exists here (isEditing is only true when it does)
        const response = await fetch(isEditing ? "/api/movies/" + movie!.id : "/api/movies", {
            method: isEditing ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const saved: Movie = await response.json();
            onSave(saved);
            reset();
        } else {
            setServerError("The server refused it (" + response.status + ").");
        }
    };

   
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto w-full max-w-2xl p-6 mt-4 bg-white rounded-xl border border-slate-200 shadow-sm"
        >
            <div className="mb-4">
                <label className={labelClass}>Title</label>
                <input {...register("title")} className={fieldClass} />
                {errors.title && <p className={errorClass}>{errors.title.message}</p>}
            </div>

            <div className="mb-4">
                <label className={labelClass}>Actors (separate by comma)</label>
                <input {...register("actors")} className={fieldClass} />
                {errors.actors && <p className={errorClass}>{errors.actors.message}</p>}
            </div>

            <div className="mb-4">
                <label className={labelClass}>Release Year</label>
                <input type="number" {...register("release_year", { valueAsNumber: true })} className={fieldClass} />
                {errors.release_year && <p className={errorClass}>{errors.release_year.message}</p>}
            </div>

            <div className="mb-4">
                <label className={labelClass}>Picture Link (optional)</label>
                <input
                    type="text"
                    placeholder="https://example.com/poster.jpg or /posters/movie.jpg"
                    {...register("image_url")}
                    className={fieldClass}
                />
                {errors.image_url && <p className={errorClass}>{errors.image_url.message}</p>}
            </div>

            <p className="text-sm text-rose-700 mb-2">{serverError}</p>

            <div className="flex flex-row gap-4">
                <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
                >
                    {isEditing ? "Save Changes" : "Add Movie"}
                </button>
                <button
                    type="button"
                    onClick={onHide}
                    className="w-full rounded-lg bg-slate-500 px-4 py-2 font-semibold text-white hover:bg-slate-600 transition cursor-pointer"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
};
export default MovieForm;