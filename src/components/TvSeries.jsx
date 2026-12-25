import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaTv } from "react-icons/fa";
import { fetchData } from "../Utility/api";

const TvSeries = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData("/tv-shows")
      .then((data) => setShows(Array.isArray(data) ? data.slice(0, 6) : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-[#09090D] py-16 px-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              Binge Worthy
            </p>
            <h2 className="text-3xl md:text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
              Popular TV Shows
            </h2>
          </div>
          <button
            onClick={() => navigate("/tv-shows")}
            className="text-sm font-semibold text-[#00A8E8] hover:text-[#9B5DE5] transition-colors"
          >
            See All TV Shows →
          </button>
        </div>

        {/* TV Show Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-[#14141A] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shows.map((show) => (
              <div
                key={show._id}
                onClick={() => navigate(`/tvshow-details/${show._id}`)}
                className="group cursor-pointer bg-[#14141A] rounded-xl overflow-hidden border border-white/10 hover:border-[#00A8E8] shadow-lg transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Thumbnail */}
                <div className="relative h-52 w-full overflow-hidden bg-[#1E1E26]">
                  <img
                    src={show.image}
                    alt={show.name || show.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-black/75 text-yellow-400 backdrop-blur-sm">
                    <FaStar className="text-[11px]" /> {show.rating}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#9B5DE5]/90 text-white">
                    <FaTv className="text-[11px]" /> S{show.season} • {show.episodes} Eps
                  </span>
                </div>

                {/* Details */}
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-white truncate group-hover:text-[#00A8E8] transition-colors">
                      {show.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5 truncate">
                      {show.genre} • {show.releaseYear || show.releaseDate}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 px-4 py-2 rounded-lg bg-[#00A8E8] group-hover:bg-[#9B5DE5] text-black group-hover:text-white font-semibold text-xs transition-colors duration-200"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TvSeries;
