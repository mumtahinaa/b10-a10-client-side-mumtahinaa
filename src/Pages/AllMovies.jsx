import React, { useEffect, useState } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { fetchData } from "../Utility/api";
import MovieCard from "../components/MovieCard";

const GENRES = ["All", "Action", "Sci-fi", "Comedy", "Drama", "Horror", "Romance", "Animation"];

const AllMovies = () => {
  const loadedMovies = useLoaderData();
  const initialMovies = Array.isArray(loadedMovies) ? loadedMovies : [];
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(searchParams.get("genre") || "All");
  const [allMovies, setAllMovies] = useState(initialMovies);

  // Sync genre when navigating from the Home page genre cards
  useEffect(() => {
    const urlGenre = searchParams.get("genre");
    if (urlGenre) {
      setSelectedGenre(urlGenre);
    }
  }, [searchParams]);

  // Fetch matching movies when typing in the search bar
  useEffect(() => {
    if (search.trim() === "") {
      setAllMovies(initialMovies);
      return;
    }

    fetchData(`/movies?searchParams=${encodeURIComponent(search)}`)
      .then((data) => setAllMovies(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err));
  }, [search, initialMovies]);

  const handleGenreClick = (genre) => {
    setSelectedGenre(genre);
    if (genre === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ genre });
    }
  };

  // Filter movies by selected genre
  const visibleMovies =
    selectedGenre === "All"
      ? allMovies
      : allMovies.filter(
          (movie) =>
            movie.genre &&
            movie.genre.toLowerCase().includes(selectedGenre.toLowerCase())
        );

  return (
    <div className="bg-black min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            Movie Library
          </p>
          <h1 className="text-4xl md:text-5xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
            Explore All Movies
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Search by title or filter by your favorite genre.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-6 relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            name="search"
            placeholder="Search movies by title..."
            className="input input-bordered w-full pl-11 bg-[#14141A] text-white border-[#9B5DE5]/50 focus:border-[#00A8E8] placeholder-gray-400 rounded-xl"
          />
        </div>

        {/* Genre Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {GENRES.map((genre) => {
            const active = selectedGenre.toLowerCase() === genre.toLowerCase();
            return (
              <button
                key={genre}
                type="button"
                onClick={() => handleGenreClick(genre)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#9B5DE5] text-white shadow-md shadow-[#9B5DE5]/30"
                    : "bg-[#14141A] text-gray-300 border border-white/10 hover:border-[#00A8E8] hover:text-[#00A8E8]"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        {/* Movies Grid */}
        {visibleMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {visibleMovies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#14141A] rounded-2xl border border-white/10">
            <p className="text-xl font-semibold text-white">No movies found</p>
            <p className="text-sm text-gray-400 mt-1">
              Try a different search term or reset your genre filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                handleGenreClick("All");
              }}
              className="mt-4 px-5 py-2 rounded-lg bg-[#00A8E8] hover:bg-[#9B5DE5] text-black hover:text-white font-semibold text-sm transition-colors"
            >
              Show All Movies
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllMovies;
