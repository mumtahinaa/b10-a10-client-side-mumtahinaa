import React, { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { FaPaperPlane } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    Swal.fire({
      title: "You're In!",
      text: "Thanks for joining CineNest! We'll send you weekly movie picks.",
      icon: "success",
      background: "#14141A",
      color: "#ffffff",
      confirmButtonColor: "#9B5DE5",
    });

    setEmail("");
  };

  return (
    <section className="bg-black py-16 px-6">
      <div className="max-w-5xl mx-auto rounded-2xl bg-gradient-to-r from-[#9B5DE5]/20 via-[#14141A] to-[#00A8E8]/20 border border-[#9B5DE5]/35 p-8 sm:p-12 text-center shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
          Weekly Watchlist
        </p>
        <h2 className="text-3xl sm:text-4xl font-bebas tracking-wide text-white mt-2">
          Never Miss a <span className="text-[#9B5DE5]">Great</span>{" "}
          <span className="text-[#00A8E8]">Movie</span> Again
        </h2>
        <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto mt-3">
          Subscribe for hand-picked weekend recommendations, or create a free
          account to start building your own favorites collection today.
        </p>

        {/* Simple Email Form */}
        <form
          onSubmit={handleSubscribe}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="input input-bordered w-full bg-black/70 text-white border-[#9B5DE5]/50 focus:border-[#00A8E8] placeholder-gray-400"
          />
          <button
            type="submit"
            className="btn w-full sm:w-auto px-6 bg-[#9B5DE5] hover:bg-[#00A8E8] text-white border-none font-semibold inline-flex items-center gap-2"
          >
            <FaPaperPlane className="text-xs" /> Subscribe
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-5">
          Want to add your own movies?{" "}
          <Link to="/register" className="text-[#00A8E8] hover:underline font-medium">
            Create a free account →
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
