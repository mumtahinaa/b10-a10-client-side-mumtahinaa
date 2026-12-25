import React from "react";
import { FaHeart, FaPlusCircle, FaSearch, FaStar } from "react-icons/fa";

const features = [
  {
    icon: FaSearch,
    title: "Instant Discovery",
    description:
      "Search movies by title or filter by genre to find your next favorite watch in seconds.",
    accent: "purple",
  },
  {
    icon: FaHeart,
    title: "Personal Favorites",
    description:
      "Save the movies you love into your personal favorites list so you never lose track of them.",
    accent: "blue",
  },
  {
    icon: FaPlusCircle,
    title: "Community Powered",
    description:
      "Add new movies, update details, and share honest ratings with fellow cinema fans.",
    accent: "purple",
  },
  {
    icon: FaStar,
    title: "Clear Ratings & Info",
    description:
      "See ratings, runtime, release year, and summaries at a glance before you hit play.",
    accent: "blue",
  },
];

const WhyCineNest = () => {
  return (
    <section className="bg-black py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            Built For Movie Fans
          </p>
          <h2 className="text-3xl md:text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
            Why Choose CineNest?
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2">
            Everything you need to explore, rate, and organize movies and TV
            shows—simple, fast, and fun to use.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            const isPurple = item.accent === "purple";

            return (
              <div
                key={item.title}
                className="bg-[#14141A] border border-white/10 hover:border-[#9B5DE5]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    isPurple
                      ? "bg-[#9B5DE5]/15 text-[#9B5DE5]"
                      : "bg-[#00A8E8]/15 text-[#00A8E8]"
                  }`}
                >
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyCineNest;
