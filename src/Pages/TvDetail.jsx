import React from "react";
import { useLoaderData, Link } from "react-router-dom";
import { FaStar, FaTv, FaCalendarAlt, FaArrowLeft } from "react-icons/fa";

const TvDetail = () => {
  const show = useLoaderData();

  return (
    <div className="bg-black min-h-screen py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/tv-shows"
          className="inline-flex items-center gap-2 text-sm text-[#00A8E8] hover:text-[#9B5DE5] mb-6 transition-colors"
        >
          <FaArrowLeft /> Back to TV Shows
        </Link>

        <div className="bg-[#14141A] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row gap-8 shadow-xl">
          {/* Show Image */}
          <div className="w-full lg:w-2/5 shrink-0">
            <img
              src={show.image}
              alt={show.name}
              className="w-full h-[420px] object-cover rounded-xl shadow-lg"
            />
          </div>

          {/* Show Details */}
          <div className="w-full lg:w-3/5 text-white flex flex-col justify-center">
            <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold bg-[#9B5DE5]/20 text-[#00A8E8] border border-[#9B5DE5]/30">
              {show.genre}
            </span>

            <h1 className="text-4xl md:text-5xl font-bebas tracking-wide text-[#9B5DE5] mt-3">
              {show.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mt-3">
              <span className="inline-flex items-center gap-1.5">
                <FaStar className="text-yellow-400" /> {show.rating}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaCalendarAlt className="text-[#00A8E8]" /> {show.releaseDate || show.releaseYear}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FaTv className="text-[#9B5DE5]" /> Season {show.season} • {show.episodes} Episodes
              </span>
            </div>

            <p className="text-gray-300 mt-5 text-sm sm:text-base leading-relaxed">
              {show.description}
            </p>

            {Array.isArray(show.actors) && show.actors.length > 0 && (
              <div className="mt-5 pt-4 border-t border-white/10">
                <p className="text-xs uppercase tracking-wider text-[#00A8E8] font-semibold">
                  Cast
                </p>
                <p className="text-sm text-gray-300 mt-1">
                  {show.actors.join(", ")}
                </p>
              </div>
            )}

            {Array.isArray(show.directors) && show.directors.length > 0 && (
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wider text-[#00A8E8] font-semibold">
                  Directors
                </p>
                <p className="text-sm text-gray-300 mt-1">
                  {show.directors.join(", ")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TvDetail;
