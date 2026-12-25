import { Link, NavLink } from "react-router-dom";
import { FaRegUserCircle, FaBars } from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../Utility/AuthProvider";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "All Movies" },
  { to: "/tv-shows", label: "TV Shows" },
  { to: "/add-movie", label: "Add Movie" },
  { to: "/favorites", label: "My Favorites" },
];

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const linkClass = ({ isActive }) =>
    `text-sm md:text-base font-medium transition-colors duration-200 px-3 py-1.5 rounded-lg ${
      isActive
        ? "text-[#00A8E8] bg-[#00A8E8]/10"
        : "text-gray-200 hover:text-[#9B5DE5] hover:bg-white/5"
    }`;

  return (
    <nav className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
      {/* Left: Mobile Menu + Brand Logo */}
      <div className="flex items-center gap-3">
        <div className="dropdown lg:hidden">
          <button
            tabIndex={0}
            type="button"
            aria-label="Open navigation menu"
            className="btn btn-ghost btn-sm text-white hover:bg-white/10"
          >
            <FaBars className="w-5 h-5" />
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-[#14141A] border border-[#9B5DE5]/30 rounded-xl mt-3 w-56 p-3 shadow-2xl space-y-1 z-40"
          >
            {navLinks.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={linkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/" className="text-2xl md:text-3xl font-bold flex items-center gap-0.5">
          <span className="text-[#9B5DE5] font-bebas tracking-wider text-3xl md:text-4xl">
            Cine
          </span>
          <span className="text-[#00A8E8] font-pacifico text-xl md:text-2xl">
            Nest
          </span>
        </Link>
      </div>

      {/* Center: Desktop Links */}
      <div className="hidden lg:flex items-center gap-2">
        {navLinks.map((item) => (
          <NavLink key={item.to} to={item.to} className={linkClass}>
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Right: User Avatar & Auth Buttons */}
      <div className="flex items-center gap-3">
        {user && user?.photoURL ? (
          <div className="tooltip tooltip-bottom" data-tip={user?.displayName || user?.email}>
            <img
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#9B5DE5] hidden sm:block"
              src={user.photoURL}
              alt={user?.displayName || "User profile"}
            />
          </div>
        ) : (
          user && (
            <div className="tooltip tooltip-bottom" data-tip={user?.email}>
              <FaRegUserCircle className="text-[#00A8E8] w-8 h-8 hidden sm:block" />
            </div>
          )
        )}

        {user ? (
          <button
            onClick={logOut}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#9B5DE5] text-white hover:bg-[#00A8E8] transition-colors duration-200"
          >
            Log Out
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold rounded-lg border border-[#00A8E8] text-[#00A8E8] hover:bg-[#00A8E8] hover:text-black transition-colors duration-200"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#9B5DE5] text-white hover:bg-[#00A8E8] transition-colors duration-200"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
