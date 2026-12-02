/*
 * Name: Jaeryn Franco
 * Date: November 28, 2026
 * Program: IMR Movies Home page
 * Description: This is the home page of the IMR Movies app and combines every feature on one screen.
 * Input: the user can open the add form, submit a new movie, or edit and delete existing movies.
 * Processing: the page keeps a "refresh" flag that flips whenever a movie is added, which tells the
 * Movies component to fetch the latest list from the database again.
 * Output: it displays the page header, the Add Movie button and form, and the grid of all movies.
 */
"use client";

import { useState } from "react";
import Movies from "@/components/Movies";
import Hero from "@/components/Hero";
import Add from "@/components/Add";

const Home = () => {
   
    const [refresh, setRefresh] = useState(false);
    const [showForm, setShowForm] = useState(false);

   
    return (
        <div className="mx-auto max-w-5xl">
            <Hero title = "IMR Movie Database" subtitle = "Browse, add and edit movies" />

            {/* Add Movie button + form */}
            <Add
                showForm={showForm}
                setShowForm={setShowForm}
                onMovieAdded={() => setRefresh(!refresh)}
            />

            {/* List of all movies (with Edit / Delete) */}
            <Movies refresh={refresh} />
        </div>
    );
};

export default Home;
