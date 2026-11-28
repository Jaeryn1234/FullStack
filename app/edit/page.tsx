"use client";

import { useState } from "react";
import Movies from '@/components/Movies';
import Header from '@/components/Header';
import Add from '@/components/Add';

const Home = () => {
  const [refresh, setRefresh] = useState(false);
  return(
    <main className="min-h-screen mx-auto max-w-5xl">
      <Movies refresh={refresh}/>;
    </main>
  );
};

export default Home;
