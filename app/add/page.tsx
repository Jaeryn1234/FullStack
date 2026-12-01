/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Add page
 * Description: This page is dedicated to adding new movies to the IMR database.
 * Input: the user types a title, actors, release year and an optional picture link into the movie form
 * and presses Add Movie.
 * Processing: the form is validated with zod, then MovieForm sends a POST request to /api/movies,
 * which inserts the movie into Supabase.
 * Output: a success message with the new movie's title is shown and the form closes, ready for the next movie.
 */
"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Add from "@/components/Add";

const AddPage = () => {
    // ----- State -----
    const [showForm, setShowForm] = useState(true); // form starts open on this page
    const [message, setMessage] = useState("");

    // ----- Render -----
    return (
        <div className="mx-auto max-w-5xl pb-10">
            <Header title="Add a Movie" subtitle="Fill in the form to add a new movie" />

            {/* Success message after a movie is added */}
            {message && (
                <p className="mx-6 mb-4 rounded-lg bg-green-100 p-3 text-center font-medium text-green-800">
                    {message}
                </p>
            )}

            <Add
                showForm={showForm}
                setShowForm={(show) => {
                    setShowForm(show);
                    if (show) setMessage(""); // clear old message when adding another movie
                }}
                onMovieAdded={(movie) => setMessage('"' + movie.title + '" was added successfully.')}
            />
        </div>
    );
};

export default AddPage;
