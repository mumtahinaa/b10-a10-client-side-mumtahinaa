import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { FaStar, FaTv } from "react-icons/fa";

const TvShows = () => {
  const navigate = useNavigate();
  const loadedShows = useLoaderData();
  const tvShows = Array.isArray(loadedShows) ? loadedShows : [];

  return (
    <div className="bg-black min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            Series Collection
          </p>
          <h1 className="text-4xl md:text-5xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
            Popular TV Shows
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Discover top-rated series, seasons, and episodes to binge next.
          </p>
        </div>

        {/* Shows Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tvShows.map((show) => (
            <div
              key={show._id || show.id}
              onClick={() => navigate(`/tvshow-details/${show._id}`)}
              className="group cursor-pointer bg-[#14141A] rounded-xl overflow-hidden border border-white/10 hover:border-[#00A8E8] shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#1E1E26]">
                <img
                  src={show.image}
                  alt={show.name || show.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-black/75 text-yellow-400 backdrop-blur-sm">
                  <FaStar className="text-[11px]" /> {show.rating}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#9B5DE5]/90 text-white">
                  <FaTv className="text-[11px]" /> Season {show.season} • {show.episodes} Eps
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white group-hover:text-[#00A8E8] transition-colors">
                    {show.name}
                  </h2>
                  <p className="text-sm text-[#9B5DE5] font-medium mt-1">
                    {show.genre}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Release Year: {show.releaseYear || show.releaseDate}
                  </p>
                </div>

                <button
                  type="button"
                  className="mt-5 w-full py-2.5 rounded-lg bg-[#00A8E8] group-hover:bg-[#9B5DE5] text-black group-hover:text-white font-semibold text-sm transition-colors duration-200"
                >
                  See Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TvShows;
