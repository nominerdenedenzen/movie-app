"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@base-ui/react";
import { ChevronRight } from "lucide-react";
import { MovieItems } from ".";
import { Pagination } from "./Pagination";

const Toprated = ({ limit }) => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
    },
  };

  useEffect(() => {
    const fetchTopRated = async () => {
      try {
        const res = await fetch(
          `/api/tmdb/movie/top_rated?language=en-US&page=${page}`,
          options,
        );
        const data = await res.json();
        setMovies(data.results || []);
        setTotalPages(Math.min(data.total_pages || 1, 500));
      } catch (err) {
        console.error(err);
      }
    };
    fetchTopRated();
  }, [page]);

  const displayedMovies = limit ? movies.slice(0, limit) : movies;

  return (
    <>
      <div className="flex justify-between items-center mt-15">
        <h1 className="font-semibold text-[24px]">Top-rated</h1>
        {limit && (
          <Link href="/toprated">
            <Button className="flex items-center gap-1 py-2 px-4 cursor-pointer">
              See More <ChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-6">
        {displayedMovies.map((movie) => (
          <MovieItems
            key={movie.id}
            id={movie.id}
            title={movie.title}
            rating={movie.vote_average}
            img={movie.poster_path}
            className="mb-8"
          />
        ))}
      </div>

      {!limit && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </>
  );
};

export default Toprated;
