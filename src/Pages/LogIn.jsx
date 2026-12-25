import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { AuthContext } from "../Utility/AuthProvider";

const LogIn = () => {
  const { googleSignIn, setUser, signIn } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    setError("");

    signIn(email, password)
      .then((result) => {
        setUser(result.user);
        navigate(location?.state ? location.state : "/");
      })
      .catch((err) => {
        setError(err.code);
      });
  };

  const handleGoogleLogin = () => {
    googleSignIn()
      .then((result) => {
        setUser(result.user);
        navigate(location?.state ? location.state : "/");
      })
      .catch((err) => {
        setError(err.code);
      });
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-12">
      <Link to="/" className="mb-6 flex items-center gap-0.5">
        <span className="text-[#9B5DE5] font-bebas tracking-wider text-4xl">
          Cine
        </span>
        <span className="text-[#00A8E8] font-pacifico text-2xl">Nest</span>
      </Link>

      <div className="w-full max-w-md p-8 bg-[#14141A] border border-[#9B5DE5]/30 shadow-2xl rounded-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bebas tracking-wide text-[#9B5DE5]">
            Welcome Back
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Sign in to access your favorites and add movies.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs text-gray-300 block mb-1.5">Email</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="input input-bordered w-full bg-black/60 text-white border-[#9B5DE5]/40 focus:border-[#00A8E8]"
              required
            />
          </div>

          <div>
            <label className="text-xs text-gray-300 block mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                className="input input-bordered w-full bg-black/60 text-white border-[#9B5DE5]/40 focus:border-[#00A8E8] pr-11"
                required
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPass ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <button
            type="submit"
            className="btn w-full bg-[#9B5DE5] hover:bg-[#00A8E8] text-white border-none font-semibold"
          >
            Login
          </button>
        </form>

        <div className="divider text-gray-500 text-xs">OR</div>

        <button
          onClick={handleGoogleLogin}
          className="btn w-full bg-[#00A8E8] hover:bg-[#9B5DE5] text-black hover:text-white border-none font-semibold flex items-center justify-center gap-2"
        >
          <FaGoogle /> Sign in with Google
        </button>

        <p className="text-center text-sm text-gray-400">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-[#00A8E8] hover:underline font-medium">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LogIn;
