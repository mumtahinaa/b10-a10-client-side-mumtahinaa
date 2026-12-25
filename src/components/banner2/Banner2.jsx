import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { FaPlay, FaPlus, FaStar, FaCalendarAlt, FaFilm } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "./banner2.css";

import { fetchData } from "../../Utility/api";

const Banner2 = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData("/banner")
      .then((data) => setMovies(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[520px] md:h-[580px] bg-[#0A0A0F] flex flex-col items-center justify-center gap-3">
        <span className="loading loading-spinner loading-lg text-[#9B5DE5]"></span>
        <p className="text-sm text-gray-400">Loading featured showcase...</p>
      </div>
    );
  }

  return (
    <section className="w-full h-[520px] md:h-[600px] bg-black relative">
      {movies.length > 0 && (
        <Swiper
          key={movies.length}
          centeredSlides
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation
          loop={movies.length > 1}
          effect="fade"
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          className="hero-swiper"
        >
          {movies.map((movie, index) => (
            <SwiperSlide
              key={movie._id || movie.id || index}
              className="relative w-full h-full bg-black"
            >
              {/* Background Poster Image */}
              <img
                src={movie.image}
                alt={`${movie.title} Banner`}
                fetchPriority={index === 0 ? "high" : "low"}
                loading={index === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover object-center opacity-75"
              />

              {/* Smooth Dark Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

              {/* Hero Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
                  <div className="max-w-xl">
                    {/* Spotlight Badge */}
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#9B5DE5]/20 text-[#00A8E8] border border-[#9B5DE5]/40 mb-4">
                      Featured Spotlight
                    </span>

                    {/* Title */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bebas tracking-wide text-white leading-none">
                      <span className="text-[#9B5DE5]">{movie.title}</span>{" "}
                      <span className="text-[#00A8E8]">{movie.highlight}</span>
                    </h1>

                    {/* Info Pills */}
                    <div className="flex flex-wrap items-center gap-3 mt-4 text-xs sm:text-sm text-gray-200">
                      {movie.rating && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                          <FaStar className="text-yellow-400" /> {movie.rating}
                        </span>
                      )}
                      {movie.year && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                          <FaCalendarAlt className="text-[#00A8E8]" /> {movie.year}
                        </span>
                      )}
                      {movie.genre && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm">
                          <FaFilm className="text-[#9B5DE5]" /> {movie.genre}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed line-clamp-3">
                      {movie.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        to="/movies"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#9B5DE5] hover:bg-[#00A8E8] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#9B5DE5]/25 transition-all duration-200"
                      >
                        <FaPlay className="text-xs" /> Explore Movies
                      </Link>
                      <Link
                        to="/add-movie"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm sm:text-base backdrop-blur-sm transition-all duration-200"
                      >
                        <FaPlus className="text-xs" /> Add a Movie
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
};

export default Banner2;
