import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../Utility/AuthProvider";

const Register = () => {
  const { register, setUser, googleSignIn } = useContext(AuthContext);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;

    setError("");

    if (name.length < 4) {
      setError("Name should be at least 4 characters long.");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "Password must contain at least one uppercase letter, one lowercase letter, and be at least 6 characters long."
      );
      return;
    }

    register(email, password)
      .then((result) => {
        setUser(result.user);
        navigate("/");
      })
      .catch((err) => {
        setError(err.code);
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        setUser(result.user);
        navigate(location?.state ? location.state : "/");
      })
      .catch((err) => {
        setError(err.code);
      });
  };

  const inputClass =
    "input input-bordered w-full bg-black/60 text-white border-[#9B5DE5]/40 focus:border-[#00A8E8]";

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-12">
      <Link to="/" className="mb-6 flex items-center gap-0.5">
        <span className="text-[#9B5DE5] font-bebas tracking-wider text-4xl">
          Cine
        </span>
        <span className="text-[#00A8E8] font-pacifico text-2xl">Nest</span>
      </Link>

      <div className="w-full max-w-md bg-[#14141A] border border-[#9B5DE5]/30 p-8 rounded-2xl shadow-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bebas tracking-wide text-[#9B5DE5]">
            Create Account
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Join CineNest to save favorites and share movies.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            className={inputClass}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            className={inputClass}
          />
          <input
            type="url"
            name="photo"
            placeholder="Photo URL (optional)"
            className={inputClass}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className={inputClass}
          />

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <button
            type="submit"
            className="btn w-full bg-[#9B5DE5] hover:bg-[#00A8E8] text-white border-none font-semibold"
          >
            Register
          </button>
        </form>

        <div className="divider text-gray-500 text-xs">OR</div>

        <button
          onClick={handleGoogleSignIn}
          className="btn w-full flex gap-2 bg-white text-black hover:bg-gray-200 border-none font-semibold"
        >
          <FcGoogle size={20} /> Sign up with Google
        </button>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-[#00A8E8] hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
