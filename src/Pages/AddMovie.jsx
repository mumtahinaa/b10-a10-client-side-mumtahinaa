import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Rating } from "react-simple-star-rating";
import Swal from "sweetalert2";
import { AuthContext } from "../Utility/AuthProvider";
import { fetchData } from "../Utility/api";

const GENRES = ["Comedy", "Sci-fi", "Drama", "Horror", "Action", "Animation", "Romance"];
const YEARS = ["2026", "2025", "2024", "2023", "2022", "2021", "2020"];

const AddMovie = () => {
  const { user } = useContext(AuthContext);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();
  const [rating, setRating] = useState(0);

  const handleRating = (rate) => {
    setRating(rate);
    setValue("rating", rate);
  };

  const onSubmit = (data) => {
    if (!rating) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please select a rating!",
        background: "#14141A",
        color: "#ffffff",
        confirmButtonColor: "#9B5DE5",
      });
      return;
    }

    const movieData = { ...data, rating, userEmail: user?.email };

    fetchData("/movies", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(movieData),
    })
      .then((res) => {
        if (res.insertedId) {
          Swal.fire({
            title: "Success!",
            text: "Movie added successfully.",
            icon: "success",
            background: "#14141A",
            color: "#ffffff",
            confirmButtonColor: "#9B5DE5",
          });
          reset();
          setRating(0);
          setValue("rating", 0);
        }
      })
      .catch(() => {
        Swal.fire("Error", "Failed to add movie. Please try again.", "error");
      });
  };

  const inputClass =
    "input input-bordered w-full bg-black/60 text-white border-[#9B5DE5]/50 focus:border-[#00A8E8] placeholder-gray-500";

  return (
    <div className="min-h-screen bg-black py-12 px-6 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-[#14141A] border border-[#9B5DE5]/30 rounded-2xl p-6 sm:p-10 shadow-2xl">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            Contribute to CineNest
          </p>
          <h1 className="text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-1">
            Add a New Movie
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Share your favorite movies with the community by filling in the details below.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Movie Title */}
            <div>
              <label className="text-sm font-medium text-gray-200 block mb-1.5">
                Movie Title
              </label>
              <input
                type="text"
                className={inputClass}
                placeholder="Enter movie title"
                {...register("title", {
                  required: "Movie title is required",
                  minLength: {
                    value: 2,
                    message: "Title must be at least 2 characters",
                  },
                })}
              />
              {errors.title && (
                <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>
              )}
            </div>

            {/* Movie Poster URL */}
            <div>
              <label className="text-sm font-medium text-gray-200 block mb-1.5">
                Movie Poster URL
              </label>
              <input
                type="url"
                className={inputClass}
                placeholder="https://example.com/poster.jpg"
                {...register("poster", {
                  required: "Movie poster URL is required",
                  pattern: {
                    value: /^(ftp|http|https):\/\/[^ "]+$/,
                    message: "Enter a valid URL",
                  },
                })}
              />
              {errors.poster && (
                <p className="text-red-400 text-xs mt-1">{errors.poster.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Genre */}
            <div>
              <label className="text-sm font-medium text-gray-200 block mb-1.5">
                Genre
              </label>
              <select
                className="select select-bordered w-full bg-black/60 text-white border-[#9B5DE5]/50 focus:border-[#00A8E8]"
                {...register("genre", { required: "Select a genre" })}
              >
                <option value="">Select Genre</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              {errors.genre && (
                <p className="text-red-400 text-xs mt-1">{errors.genre.message}</p>
              )}
            </div>

            {/* Duration */}
            <div>
              <label className="text-sm font-medium text-gray-200 block mb-1.5">
                Duration (min)
              </label>
              <input
                type="number"
                className={inputClass}
                placeholder="120"
                {...register("duration", {
                  required: "Duration is required",
                  min: {
                    value: 60,
                    message: "Must be at least 60 minutes",
                  },
                })}
              />
              {errors.duration && (
                <p className="text-red-400 text-xs mt-1">{errors.duration.message}</p>
              )}
            </div>

            {/* Release Year */}
            <div>
              <label className="text-sm font-medium text-gray-200 block mb-1.5">
                Release Year
              </label>
              <select
                className="select select-bordered w-full bg-black/60 text-white border-[#9B5DE5]/50 focus:border-[#00A8E8]"
                {...register("releaseYear", { required: "Select a release year" })}
              >
                <option value="">Select Year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              {errors.releaseYear && (
                <p className="text-red-400 text-xs mt-1">{errors.releaseYear.message}</p>
              )}
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="text-sm font-medium text-gray-200 block mb-1.5">
              Your Rating
            </label>
            <div className="flex items-center space-x-2 rating-container bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 w-fit">
              <Rating
                allowFraction
                onClick={handleRating}
                initialValue={rating}
                showTooltip
                tooltipArray={[
                  "Terrible",
                  "Terrible+",
                  "Bad",
                  "Bad+",
                  "Average",
                  "Average+",
                  "Great",
                  "Great+",
                  "Awesome",
                  "Awesome+",
                ]}
                transition
              />
            </div>
          </div>

          {/* Summary */}
          <div>
            <label className="text-sm font-medium text-gray-200 block mb-1.5">
              Summary
            </label>
            <textarea
              rows={4}
              className="textarea textarea-bordered w-full bg-black/60 text-white border-[#9B5DE5]/50 focus:border-[#00A8E8] placeholder-gray-500"
              placeholder="Write a short summary about this movie..."
              {...register("summary", {
                required: "Summary is required",
                minLength: {
                  value: 10,
                  message: "Summary must be at least 10 characters",
                },
              })}
            />
            {errors.summary && (
              <p className="text-red-400 text-xs mt-1">{errors.summary.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#9B5DE5] hover:bg-[#00A8E8] text-white font-semibold text-base shadow-lg shadow-[#9B5DE5]/25 transition-colors duration-200"
          >
            Add Movie
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;
