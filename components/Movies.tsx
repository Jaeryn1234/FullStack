/*
 * Name: Bao Nguyen
 * Date: November 30, 2026
 * Program: IMR Movies Movies component
 * Description: This component displays every movie stored in the Supabase database as a grid of cards.
 * Input: it receives a "refresh" flag from the parent page, and the user's clicks on the Edit and Delete buttons.
 * Processing: it fetches the movie list from GET /api/movies whenever the page loads or "refresh" changes,
 * opens a pre-filled MovieForm when Edit is clicked (which sends a PATCH request), and sends a DELETE
 * request to /api/movies/[id] when Delete is clicked.
 * Output: it renders the movie cards (with each movie's picture, or a "No picture" box when there is none
 * or the link is broken), a loading message, and the edit form, and updates the list on screen
 * right away after a movie is edited or deleted.
 */
"use client";

import { useState, useEffect } from "react";
import MovieForm from "@/components/MovieForm";
import { Movie } from "@/data/movies";

interface MoviesProp {
    refresh: boolean;
}

const buttonClass = "w-full rounded-lg px-4 py-2 font-semibold text-white transition cursor-pointer";

const Movies = ({ refresh }: MoviesProp) => {
    // ----- State -----
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null); // movie currently being edited (null = form hidden)
    const [loadError, setLoadError] = useState("");

    // ----- Load movies from the API -----
    useEffect(() => {
        const loadMovies = async () => {
            setLoading(true);
            setLoadError("");

            try {
                const response = await fetch("/api/movies");

                if (response.ok) {
                    const data: Movie[] = await response.json();
                    setMovies(data);
                } else {
                    // Error responses may have an empty body, so read it as text instead of JSON
                    console.log("Failed to load movies:", response.status, await response.text());
                    setLoadError("Could not load movies (error " + response.status + ").");
                }
            } catch (error) {
                console.log("Failed to load movies:", error);
                setLoadError("Could not connect to the server.");
            }

            setLoading(false);
        };

        loadMovies();
    }, [refresh]); // Runs when the component first loads and whenever refresh changes


    const handleEdit = (movie: Movie) => {
        setEditingMovie(movie);
        window.scrollTo({ top: 0, behavior: "smooth" }); // bring the form into view
    };

   
    const handleSave = (updated: Movie) => {
        setMovies(movies.map((movie) => (movie.id === updated.id ? updated : movie)));
        setEditingMovie(null);
    };

 
    const handleDelete = async (id: number) => {
        const response = await fetch("/api/movies/" + id, {
            method: "DELETE",
        });

        if (response.ok) {
            setMovies(movies.filter((movie) => movie.id !== id));
            if (editingMovie?.id === id) setEditingMovie(null);
        }
    };

  
    return (
        <section className="px-6 pb-10">
            {/* Edit form (only shown after clicking Edit) */}
            {editingMovie && (
                <div className="mb-8">
                    <h2 className="text-xl font-bold text-slate-800 text-center">
                        Editing: {editingMovie.title}
                    </h2>
                    <MovieForm
                        key={editingMovie.id} // remount so the form refills when a different movie is chosen
                        movie={editingMovie}
                        onSave={handleSave}
                        onHide={() => setEditingMovie(null)}
                    />
                </div>
            )}

            {loading && <p className="text-sm text-slate-500 mb-4">Loading movies...</p>}

            {loadError && (
                <p className="mb-4 rounded-lg bg-red-100 p-3 text-center font-medium text-red-800">{loadError}</p>
            )}

            {!loading && !loadError && movies.length === 0 && (
                <p className="text-center text-slate-500">No movies yet.</p>
            )}

            {/* Movie cards */}
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {movies.map((movie) => (
                    <li
                        key={movie.id}
                        className={
                            "flex flex-col bg-white rounded-xl border p-4 shadow-sm " +
                            (editingMovie?.id === movie.id ? "border-blue-500" : "border-slate-200")
                        }
                    >
                        {/* Poster: the "No picture" text sits behind the image and shows if there is
                            no link, or if the link is broken (the image hides itself on error) */}
                        <div className="relative mb-4 flex aspect-2/3 items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                            <span className="text-sm text-slate-400">No picture</span>
                            {movie.image_url && (
                               
                                <img
                                    src={movie.image_url}
                                    alt={"Poster for " + movie.title}
                                    className="absolute inset-0 h-full w-full object-cover"
                                    onError={(e) => e.currentTarget.classList.add("hidden")}
                                />
                            )}
                        </div>

                        <p className="text-lg font-bold text-slate-900 mb-2">{movie.title}</p>

                        <p className="text-slate-700">
                            <span className="font-semibold">Actors:</span> {movie.actors}
                        </p>

                        <p className="text-slate-700">
                            <span className="font-semibold">Release Year:</span> {movie.release_year}
                        </p>

                        {/* mt-auto keeps the buttons lined up at the bottom of every card */}
                        <div className="flex flex-row gap-4 mt-auto pt-4">
                            <button
                                type="button"
                                className={buttonClass + " bg-blue-600 hover:bg-blue-700"}
                                onClick={() => handleEdit(movie)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                className={buttonClass + " bg-red-600 hover:bg-red-700"}
                                onClick={() => handleDelete(movie.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Movies;
