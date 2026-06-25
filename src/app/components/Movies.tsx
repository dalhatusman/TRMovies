"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LoadingScreen } from "./LoadingContent";

interface Movie {
  id: number;
  title: string;
  release_date: string;
  poster_path: string;
  vote_average: number;
}
export default function Movie() {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<Movie[]>([]);
  const [year, setYear] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);

  const displayTopMovies = async () => {
    setLoading(true);
    const response = await fetch(`/api?type=top_rated`);
    console.log("response status:", response.status);
    const data = await response.json();
    setResults(data.results);
    setLoading(false);
  };

  useEffect(() => {
    if (query === "") {
      displayTopMovies();
    }
  }, [query]);

  async function searchMovies() {
    // if(!query){
    //   return;
    // }
    try {
      setLoading(true);
      setResults([]);
      const res = await fetch(
        `/api?query=${encodeURIComponent(query)}&year=${year}&sort=${sort}`,
      );

      if (!res.ok) {
        console.error("Search error:", res.status);
        return;
      }

      const data = await res.json();
      setResults(data.results);
      setLoading(false);
    } catch (err) {
      console.error("Request failed:", err);
    }
  }
  const isEmptySearch = query.trim() === "";

  return (
    <div className="bg-gray-300 py-9">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-400 border border-white/10 rounded-xl p-6 mb-8 max-w-7xl mx-auto">
          <div className="flex flex-row justify-evenly">
            <div>
              <label htmlFor="" className="text-lg px-2 py-1.5 ">
                Movie Name:
              </label>
              <input
                type="text"
                placeholder=" search movies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border border-gray-300 shadow-sm bg-gray-100/20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="" className="text-lg px-2 py-1.5 ">
                Year
              </label>
              <input
                type="text"
                placeholder="Filter by year e.g. 2021"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="border border-gray-300 shadow-sm bg-gray-100/20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="" className="text-lg px-2 py-1.5 ">
                Sort By:{" "}
              </label>
              <select
                value={sort}
                className="border border-gray-300 shadow-sm bg-gray-100/20 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                onChange={(e) => setSort(e.target.value)}
              >
                <option value=""> -- Sort By -- </option>
                <option value="release_date.asc">Release Date (Oldest)</option>
                <option value="release_date.desc">Release Date (Newest)</option>
                <option value="vote_average.asc">Rating (Lowest)</option>
                <option value="vote_average.desc">Rating (Highest)</option>
              </select>
            </div>

            <div>
              <button
                onClick={searchMovies}
                className="right-1 bg-blue-600 text-white px-2 py-1.5 rounded-md mx-4 hover:bg-blue-700 active:bg-blue-800 transition text-sm"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        <div>
          {!loading && query && results.length === 0 && (
            <p className="text-gray-900">No movies found for "{query}"</p>
          )}
          {loading && <LoadingScreen />}
          {!loading && results.length > 0 && (
            <div className="">
              <p className="text-2xl font-bold text-gray-800 mb-6 mt-8">
                Top-Rated Movies
              </p>
              <hr className="border-t-3 border-gray-700 mb-8" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {results.map((movie) => (
                  <Link href={`/movies/${movie.id}`} key={movie.id}>
                    <div className="bg-gray-600 p-4 rounded-2xl">
                      <Image
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        width={500}
                        height={300}
                        alt={movie.title}
                        className="w-full h-60 rounded-lg object-cover shadow-2xl"
                      />
                      <div className="mt-3">
                        <div className="text-lg font-semibold text-indigo-300 line-clamp-1">
                          {movie.title}
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="text-indigo-200 text-sm font-bold">
                            Rating: {movie.vote_average.toFixed(1)}
                          </div>
                          <div className="text-indigo-200 text-sm font-bold">
                            Year: {movie.release_date.split("-")[0]}
                          </div>
                        </div>
                        <div className="relative flex justify-end mt-2">
                          <button className="bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 shadow-lg shadow-indigo-900/40">
                            More Details →
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
