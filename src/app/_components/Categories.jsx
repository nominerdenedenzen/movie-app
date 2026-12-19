"use client";

import { Button } from "@base-ui/react";
import { ArrowRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Frame, MovieItems } from ".";
import Upcoming from "./Upcoming";
import Popular from "./Popular";
import Toprated from "./TopRated";

export default function Categories() {
  const [movies, setMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
    },
  };

  useEffect(() => {
    const fetchUpcoming = async () => {
      try {
        const res = await fetch(
          "/api/tmdb/movie/upcoming?language=en-US&page=1",
          options,
        );
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchPopular = async () => {
      try {
        const res = await fetch(
          "/api/tmdb/movie/popular?language=en-US&page=1",
          options,
        );
        const data = await res.json();
        setPopularMovies(data.results || []);
      } catch (err) {
        console.error(err);
      }
    };

    const fetchTopRated = async () => {
      try {
        const res = await fetch(
          "/api/tmdb/movie/top_rated?language=en-US&page=1",
          options,
        );
        const data = await res.json();
        setTopRatedMovies(data.results || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPopular();
    fetchUpcoming();
    fetchTopRated();
  }, []);

  return (
    <div className="px-20 py-20 w-screen text-black bg-white">
      <Upcoming limit={10} />
      <Popular limit={10} />
      <Toprated limit={10} />
    </div>
  );
}
