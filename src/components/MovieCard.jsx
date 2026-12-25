import React from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaClock } from "react-icons/fa";

// Reusable poster card for Featured and Latest movie sections
const MovieCard = ({ movie, badge }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie-details/${movie._id}`)}
      className="group cursor-pointer bg-[#14141A] rounded-xl overflow-hidden border border-white/10 hover:border-[#9B5DE5] shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#1E1E26]">
        <img
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          {badge ? (
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider bg-[#00A8E8] text-black shadow">
              {badge}
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-black/75 text-yellow-400 backdrop-blur-sm">
            <FaStar className="text-[11px]" /> {movie.rating}
          </span>
        </div>

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
          <button
            type="button"
            className="w-full py-2 rounded-lg bg-[#00A8E8] hover:bg-[#9B5DE5] text-black hover:text-white font-semibold text-sm transition-colors duration-200"
          >
            See Details
          </button>
        </div>
      </div>

      {/* Always-visible Movie Info */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-white font-semibold text-sm sm:text-base line-clamp-1 group-hover:text-[#00A8E8] transition-colors">
            {movie.title}
          </h3>
          <p className="text-xs text-[#9B5DE5] font-medium mt-0.5">
            {movie.genre}
          </p>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400 mt-3 pt-2 border-t border-white/5">
          <span>{movie.releaseYear}</span>
          <span className="inline-flex items-center gap-1">
            <FaClock className="text-[#00A8E8]" /> {movie.duration}m
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
