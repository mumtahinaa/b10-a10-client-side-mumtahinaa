import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchData } from "../Utility/api";
import MovieCard from "./MovieCard";

const Latest = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData("/Latest")
      .then((data) => setMovies(Array.isArray(data) ? data.slice(0, 6) : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-black py-14 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              Fresh Releases
            </p>
            <h2 className="text-3xl md:text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
              Latest Movies
            </h2>
          </div>
          <button
            onClick={() => navigate("/movies")}
            className="text-sm font-semibold text-[#00A8E8] hover:text-[#9B5DE5] transition-colors"
          >
            See All Movies →
          </button>
        </div>

        {/* Movie Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="aspect-[2/3] rounded-xl bg-[#14141A] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} badge="New" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Latest;
