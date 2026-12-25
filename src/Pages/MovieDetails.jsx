import React, { useContext, useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { Rating } from "react-simple-star-rating";
import Swal from "sweetalert2";
import { FaHeart, FaEdit, FaTrashAlt, FaClock, FaCalendarAlt, FaFilm } from "react-icons/fa";
import { AuthContext } from "../Utility/AuthProvider";
import { fetchData } from "../Utility/api";

const MovieDetails = () => {
  const { user } = useContext(AuthContext);
  const movie = useLoaderData();
  const [suggestedMovies, setSuggestedMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData("/movies")
      .then((data) => {
        if (!Array.isArray(data)) return;
        const filtered = data.filter((m) => m._id !== movie._id);
        setSuggestedMovies(filtered.slice(0, 5));
      })
      .catch((err) => console.error(err));
  }, [movie]);

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Delete this movie?",
      text: "This movie will be deleted permanently!",
      icon: "warning",
      background: "#14141A",
      color: "#ffffff",
      showCancelButton: true,
      confirmButtonColor: "#9B5DE5",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetchData(`/movies/${_id}`, { method: "DELETE" })
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your movie has been deleted.",
                icon: "success",
                background: "#14141A",
                color: "#ffffff",
                confirmButtonColor: "#9B5DE5",
              });
              navigate("/movies");
            }
          })
          .catch(() => {
            Swal.fire("Error", "Failed to delete movie. Please try again.", "error");
          });
      }
    });
  };

  const handleFavorite = () => {
    const favoriteData = {
      Poster: movie.poster,
      Title: movie.title,
      Genre: movie.genre,
      Duration: movie.duration,
      ReleaseYear: movie.releaseYear,
      Rating: movie.rating,
      User: user.email,
    };

    fetchData("/favorite", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(favoriteData),
    })
      .then((result) => {
        if (result.insertedId) {
          Swal.fire({
            title: "Added!",
            text: "Movie added to your favorites!",
            icon: "success",
            background: "#14141A",
            color: "#ffffff",
            confirmButtonColor: "#9B5DE5",
          });
        }
      })
      .catch(() => {
        Swal.fire("Error", "Failed to add to favorites. Please try again.", "error");
      });
  };

  return (
    <div className="min-h-screen bg-black text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Main Movie Info */}
        <div className="lg:col-span-2 bg-[#14141A] border border-white/10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full md:w-64 h-96 object-cover rounded-xl shadow-lg shrink-0"
            />

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#9B5DE5]/20 text-[#00A8E8] border border-[#9B5DE5]/30">
                  <FaFilm /> {movie.genre}
                </span>

                <h1 className="text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-3">
                  {movie.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <FaCalendarAlt className="text-[#00A8E8]" /> {movie.releaseYear}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FaClock className="text-[#00A8E8]" /> {movie.duration} mins
                  </span>
                </div>

                {/* Rating Stars */}
                <div className="mt-4 flex items-center gap-2">
                  <Rating
                    initialValue={movie.rating}
                    readonly
                    size={24}
                    className="rating-container"
                  />
                  <span className="text-base font-semibold text-white">
                    {movie.rating} / 5
                  </span>
                </div>

                {/* Summary */}
                <p className="mt-5 text-gray-300 text-sm sm:text-base leading-relaxed">
                  {movie.summary}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={handleFavorite}
                  className="px-5 py-2.5 rounded-lg bg-[#9B5DE5] hover:bg-[#00A8E8] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <FaHeart /> Add to Favorite
                </button>
                <button
                  onClick={() => navigate(`/update-movie/${movie._id}`)}
                  className="px-5 py-2.5 rounded-lg bg-[#00A8E8] hover:bg-[#9B5DE5] text-black hover:text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <FaEdit /> Update Movie
                </button>
                <button
                  onClick={() => handleDelete(movie._id)}
                  className="px-5 py-2.5 rounded-lg bg-red-600/90 hover:bg-red-600 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <FaTrashAlt /> Delete
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Suggested Movies */}
        <aside className="bg-[#14141A] border border-white/10 rounded-2xl p-6 h-fit">
          <h2 className="text-2xl font-bebas tracking-wide text-[#9B5DE5] mb-4">
            You May Also Like
          </h2>
          <div className="space-y-3">
            {suggestedMovies.map((suggested) => (
              <div
                key={suggested._id}
                onClick={() => navigate(`/movie-details/${suggested._id}`)}
                className="flex items-center gap-4 cursor-pointer p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/10 border border-transparent hover:border-[#9B5DE5]/40 transition-all"
              >
                <img
                  src={suggested.poster}
                  alt={suggested.title}
                  loading="lazy"
                  className="w-16 h-24 object-cover rounded-lg shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-white font-semibold text-sm truncate">
                    {suggested.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-0.5">
                    {suggested.genre}
                  </p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Rating
                      initialValue={suggested.rating}
                      readonly
                      size={14}
                      fillColor="#9B5DE5"
                      className="rating-container"
                    />
                    <span className="text-xs text-gray-300">
                      {suggested.rating}/5
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default MovieDetails;
