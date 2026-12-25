import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import { MdOutlineLocalPhone } from "react-icons/md";
import { LiaAddressBookSolid } from "react-icons/lia";

const Footer = () => {
  return (
    <footer className="bg-[#0B0B10] border-t border-[#9B5DE5]/25 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <Link to="/" className="inline-flex items-center gap-0.5 mb-3">
            <span className="text-[#9B5DE5] font-bebas tracking-wider text-3xl">
              Cine
            </span>
            <span className="text-[#00A8E8] font-pacifico text-2xl">Nest</span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            CineNest is your go-to movie and TV portal for discovering trending
            blockbusters, hidden gems, and managing your personal watchlist in
            one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-[#9B5DE5] mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            <li>
              <Link to="/" className="hover:text-[#00A8E8] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/movies" className="hover:text-[#00A8E8] transition-colors">
                All Movies
              </Link>
            </li>
            <li>
              <Link to="/tv-shows" className="hover:text-[#00A8E8] transition-colors">
                TV Shows
              </Link>
            </li>
            <li>
              <Link to="/add-movie" className="hover:text-[#00A8E8] transition-colors">
                Add a Movie
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:text-[#00A8E8] transition-colors">
                My Favorites
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-[#9B5DE5] mb-4">
            Contact Us
          </h3>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-center gap-3">
              <MdOutlineLocalPhone className="text-[#00A8E8] text-xl shrink-0" />
              <span>+123 456 7890</span>
            </div>
            <div className="flex items-center gap-3">
              <CgMail className="text-[#00A8E8] text-xl shrink-0" />
              <span>support@cinenest.com</span>
            </div>
            <div className="flex items-center gap-3">
              <LiaAddressBookSolid className="text-[#00A8E8] text-xl shrink-0" />
              <span>123 Movie St., Film City</span>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-[#9B5DE5] mb-4">
            Follow Us
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Stay updated with new releases and community picks.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00A8E8] hover:bg-[#9B5DE5] hover:text-white hover:border-[#9B5DE5] transition-all"
            >
              <FaFacebook className="text-lg" />
            </a>
            <a
              href="https://x.com/afrin_mumtahina"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00A8E8] hover:bg-[#9B5DE5] hover:text-white hover:border-[#9B5DE5] transition-all"
            >
              <FaTwitter className="text-lg" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00A8E8] hover:bg-[#9B5DE5] hover:text-white hover:border-[#9B5DE5] transition-all"
            >
              <FaInstagram className="text-lg" />
            </a>
            <a
              href="https://www.linkedin.com/in/mumtahina-afrin/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#00A8E8] hover:bg-[#9B5DE5] hover:text-white hover:border-[#9B5DE5] transition-all"
            >
              <FaLinkedin className="text-lg" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-5 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} CineNest. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
