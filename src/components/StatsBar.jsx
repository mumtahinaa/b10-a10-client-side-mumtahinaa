import React from "react";
import { FaFilm, FaTv, FaStar, FaUsers } from "react-icons/fa";

const stats = [
  { icon: FaFilm, value: "500+", label: "Curated Movies", color: "text-[#9B5DE5]" },
  { icon: FaTv, value: "120+", label: "Popular TV Shows", color: "text-[#00A8E8]" },
  { icon: FaStar, value: "4.9/5", label: "Community Rating", color: "text-[#9B5DE5]" },
  { icon: FaUsers, value: "10K+", label: "Movie Lovers", color: "text-[#00A8E8]" },
];

const StatsBar = () => {
  return (
    <section className="bg-[#09090D] border-b border-white/10 py-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-4 bg-[#14141A] border border-white/10 rounded-xl p-4 sm:p-5"
            >
              <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 ${item.color}`}>
                <Icon className="text-xl" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bebas tracking-wide text-white leading-none">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StatsBar;
