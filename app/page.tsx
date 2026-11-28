"use client";

import { useState } from "react";
import Movies from '@/components/Movies';
import Header from '@/components/Header';
import Add from '@/components/Add';

const Home = () => {
    const [refresh, setRefresh] = useState(false);
    const [showForm, setShowForm] = useState(false);

    return (
        <main className="min-h-screen mx-auto max-w-5xl">
            <Header />

            <Add
                showForm={showForm}
                setShowForm={setShowForm}
                onMovieAdded={() => setRefresh(!refresh)}
            />

            <Movies refresh={refresh} />
        </main>
    );
};

export default Home;

//MovieForm triggers Add
//Add triggers Home