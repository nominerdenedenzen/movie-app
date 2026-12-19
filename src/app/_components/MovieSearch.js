"use client";

import { ArrowRight, Film, Loader2, Search, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MovieSearch = () => {
  const router = useRouter();
  const containerRef = useRef(null);

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleType = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim()) {
      setIsOpen(true);
      setIsLoading(true);
    } else {
      setIsOpen(false);
      setResults([]);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && query.trim()) {
      setIsOpen(false);
      e.target.blur();
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  useEffect(() => {
    if (!query.trim()) return;

    const controller = new AbortController();

    const fetchSearch = async () => {
      try {
        const endpoint = `/api/tmdb/search/movie?query=${encodeURIComponent(
          query.trim(),
        )}&page=1`;

        const response = await fetch(endpoint, {
          method: "GET",
          signal: controller.signal,
          headers: {
            accept: "application/json",
          },
        });

        const data = await response.json();
        setResults(data.results ? data.results.slice(0, 5) : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Search Error:", err);
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchSearch, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div ref={containerRef} className="relative w-80">
      <div className="relative flex items-center">
        <Search className="absolute left-3 h-4 w-4 text-zinc-400" />
        <input
          type="text"
          value={query}
          onChange={handleType}
          onFocus={() => {
            if (query.trim().length > 0) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search..."
          className="w-full rounded-md border border-[#E4E4E7] bg-white text-zinc-900 pl-9 pr-9 py-2 text-sm placeholder-zinc-400 outline-none focus:border-zinc-400"
        />
      </div>

      {isOpen && query.trim().length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-zinc-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center p-4 text-zinc-500">
              <Loader2 className="w-5 h-5 animate-spin" />
            </div>
          ) : results.length === 0 ? (
            <div className="p-4 text-center text-xs text-zinc-500">
              No results found
            </div>
          ) : (
            results.map((movie) => (
              <div
                key={movie.id}
                className="p-3 border-b border-zinc-100 last:border-none hover:bg-zinc-50"
              >
                <div className="flex gap-3">
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                      alt={movie.title}
                      className="w-10 h-14 object-cover rounded-md shrink-0 bg-zinc-100"
                    />
                  ) : (
                    <div className="w-10 h-14 rounded-md shrink-0 bg-zinc-100 flex items-center justify-center text-zinc-400">
                      <Film className="w-4 h-4" />
                    </div>
                  )}

                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <h4 className="font-semibold text-sm text-zinc-900 truncate">
                        {movie.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-zinc-600 mt-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                        <span>
                          {movie.vote_average
                            ? `${movie.vote_average.toFixed(1)} /10`
                            : "N/A"}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs text-zinc-500 mt-1">
                      <p>
                        {movie.release_date
                          ? movie.release_date.split("-")[0]
                          : "N/A"}
                      </p>
                      <Link
                        href={`/details/${movie.id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-1 font-medium text-zinc-900 hover:underline"
                      >
                        See more <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MovieSearch;
