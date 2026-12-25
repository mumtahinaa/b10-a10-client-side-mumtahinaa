import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFire,
  FaRocket,
  FaLaughBeam,
  FaTheaterMasks,
  FaGhost,
  FaHeart,
  FaMagic,
} from "react-icons/fa";

const genres = [
  { name: "Action", tagline: "High-energy thrills", icon: FaFire },
  { name: "Sci-fi", tagline: "Future & space worlds", icon: FaRocket },
  { name: "Comedy", tagline: "Feel-good laughs", icon: FaLaughBeam },
  { name: "Drama", tagline: "Powerful stories", icon: FaTheaterMasks },
  { name: "Horror", tagline: "Chills & suspense", icon: FaGhost },
  { name: "Romance", tagline: "Heartfelt tales", icon: FaHeart },
  { name: "Animation", tagline: "Fun for all ages", icon: FaMagic },
];

const GenreSection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#09090D] py-16 px-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
              Pick Your Mood
            </p>
            <h2 className="text-3xl md:text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
              Browse by Genre
            </h2>
          </div>
          <button
            onClick={() => navigate("/movies")}
            className="text-sm font-semibold text-[#00A8E8] hover:text-[#9B5DE5] transition-colors"
          >
            Explore All →
          </button>
        </div>

        {/* Genre Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {genres.map((genre, index) => {
            const Icon = genre.icon;
            const isPurple = index % 2 === 0;

            return (
              <button
                key={genre.name}
                type="button"
                onClick={() => navigate(`/movies?genre=${encodeURIComponent(genre.name)}`)}
                className="group text-left bg-[#14141A] border border-white/10 hover:border-[#00A8E8] rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 flex flex-col items-start gap-3"
              >
                <div
                  className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors ${
                    isPurple
                      ? "bg-[#9B5DE5]/15 text-[#9B5DE5] group-hover:bg-[#9B5DE5] group-hover:text-white"
                      : "bg-[#00A8E8]/15 text-[#00A8E8] group-hover:bg-[#00A8E8] group-hover:text-black"
                  }`}
                >
                  <Icon className="text-lg" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm sm:text-base group-hover:text-[#00A8E8] transition-colors">
                    {genre.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">{genre.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GenreSection;
