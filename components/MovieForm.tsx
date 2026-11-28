"use client";

import {useState} from "react";
import {useForm, SubmitHandler} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {movieSchema, MovieZodForm} from "@/schemas/movies"
import {Movie} from "@/data/movies";

interface MovieFormProps {
    movie?: Movie;
    
    //does not tell what the function does, just what is accepts
    onSave: (movie: Movie) => void; //now has the logic from add which is !refresh and showFormFalse
    /* Looks likes this (holds all previous logic)
    onSave={(movie: Movie) => {
        onMovieAdded();
        setShowForm(false);
    }}
     */

    onHide: () => void;
}

const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const MovieForm = ({movie, onSave, onHide}: MovieFormProps) => { 
    const [serverError, setServerError] = useState("");

    const isEditing = movie !== undefined;

    const{
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<MovieZodForm>({
        resolver: zodResolver(movieSchema),
        defaultValues: {
            title: movie?.title ?? "",
            actors: movie?.actors ?? "",
            release_year: movie?.release_year,
        },
    });

    const onSubmit: SubmitHandler<MovieZodForm> = async (data) => {
        setServerError("");

        const movieData = {
            ...data,
        };

        const response = await fetch(
        // If editing, use the movie's title in the URL.
        // If not editing (no movie was provided), use /api/movies to add a new movie.
        //movie!.title means I know the movie exists (movie isn't null or undefined). different from !movie which would mean not movie
            isEditing ? "/api/movies/" + movie!.id: "/api/movies", 
            {
                method: isEditing ? "PATCH" : "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(movieData),
            }
    );

        if(response.ok) {
            const updated: Movie = await response.json();
            onSave(updated); //triggers Add. will do !refresh and showFormFalse
            reset();
        } else{
            setServerError("The server refused it (" + response.status + ").");
        }
    };

    return(
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto w-full max-w-5xl p-6 mt-8 mb-4 bg-white rounded-xl border border-slate-200"
            
        >
            <div className="mb-4">
                <label className={labelClass}>Title</label>
                <input {...register("title")} className={fieldClass}/>
                {errors.title && <p className={errorClass}>{errors.title.message}</p>}
            </div>

            <div className="mb-4">
                <label className={labelClass}>Actors (separate by comma)</label>
                <input {...register("actors")} className={fieldClass}/>
                {errors.actors && <p className={errorClass}>{errors.actors.message}</p>}
            </div>

            <div className="mb-4">
                <label className={labelClass}>Release Year</label>
                <input type="number" {...register("release_year", {valueAsNumber: true})} className={fieldClass}/>
                {errors.release_year && <p className={errorClass}>{errors.release_year.message}</p>}
            </div>

            <p className="text-sm text-rose-700 mb-2">{serverError}</p>

            <div className="flex flex-row gap-4">
                <button 
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
                >
                    Submit
                </button>
                <button 
                    type="button"
                    onClick={onHide}
                    className="w-full rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700 transition cursor-pointer"
                >
                    Hide
                </button>
            </div>
        </form>

    );
};
export default MovieForm;