import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Utility/AuthProvider";
import { Rating } from "react-simple-star-rating";
import Swal from "sweetalert2";
import { FaTrashAlt, FaHeartBroken } from "react-icons/fa";
import { fetchData } from "../Utility/api";

const Favorites = () => {
  const { user } = useContext(AuthContext);
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    fetchData(`/favorite/${user.email}`)
      .then((data) => setFavoriteMovies(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDeleteFavorite = (_id) => {
    Swal.fire({
      title: "Remove from favorites?",
      text: "This movie will be removed from your favorites list.",
      icon: "warning",
      background: "#14141A",
      color: "#ffffff",
      showCancelButton: true,
      confirmButtonColor: "#9B5DE5",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it",
    }).then((result) => {
      if (result.isConfirmed) {
        fetchData(`/favorite/${_id}`, {
          method: "DELETE",
        })
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Removed!",
                text: "Movie removed from favorites.",
                icon: "success",
                background: "#14141A",
                color: "#ffffff",
                confirmButtonColor: "#9B5DE5",
              });
              setFavoriteMovies((prev) =>
                prev.filter((movie) => movie._id !== _id)
              );
            }
          })
          .catch(() => {
            Swal.fire(
              "Error",
              "Failed to delete favorite. Please try again.",
              "error"
            );
          });
      }
    });
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            Your Watchlist
          </p>
          <h1 className="text-4xl md:text-5xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
            Your Favorite Movies
          </h1>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-[#9B5DE5]"></span>
          </div>
        ) : favoriteMovies.length === 0 ? (
          <div className="text-center py-16 bg-[#14141A] rounded-2xl border border-white/10 max-w-lg mx-auto px-6">
            <FaHeartBroken className="text-4xl text-[#9B5DE5] mx-auto mb-3" />
            <p className="text-xl font-semibold text-white">
              No favorite movies yet
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Browse the catalog and tap &ldquo;Add to Favorite&rdquo; on any movie you love.
            </p>
            <Link
              to="/movies"
              className="inline-block mt-6 px-6 py-2.5 rounded-lg bg-[#9B5DE5] hover:bg-[#00A8E8] text-white font-semibold text-sm transition-colors"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteMovies.map((movie) => (
              <div
                key={movie._id}
                className="bg-[#14141A] border border-white/10 hover:border-[#9B5DE5]/60 rounded-xl overflow-hidden shadow-lg flex flex-col transition-all"
              >
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  loading="lazy"
                  className="w-full h-72 object-cover"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#9B5DE5]">
                      {movie.Title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {movie.Genre} • {movie.Duration} min • {movie.ReleaseYear}
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <Rating
                        initialValue={movie.Rating}
                        readonly
                        size={20}
                        className="rating-container"
                      />
                      <span className="text-sm text-gray-300">
                        {movie.Rating} / 5
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteFavorite(movie._id)}
                    className="mt-5 w-full py-2.5 rounded-lg bg-red-600/90 hover:bg-red-600 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <FaTrashAlt className="text-xs" /> Remove Favorite
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
