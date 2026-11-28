
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Code2, Mail, Lock, ArrowRight } from "lucide-react";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://codefolio-backend-8fut.onrender.com/api/auth/login",
        {
          email,
          password,
        }
      );

      sessionStorage.setItem("codefolioToken", response.data.token);
      sessionStorage.setItem(
        "codefolioUser",
        JSON.stringify(response.data.user)
      );

      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center overflow-x-hidden bg-slate-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-2 sm:mb-10"
        >
          <Code2 size={28} className="text-blue-400 sm:h-8 sm:w-8" />

          <span className="text-2xl font-bold sm:text-3xl">
            CodeFolio<span className="text-blue-400">.</span>
          </span>
        </Link>

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl shadow-blue-950/10 sm:p-8">

          <div className="text-center">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Welcome Back
            </h1>

            <p className="mt-3 mb-7 text-sm leading-6 text-slate-400 sm:mb-8 sm:text-base">
              Login to manage your developer portfolio.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-3 transition focus-within:border-blue-500 sm:px-4">
                <Mail size={18} className="shrink-0 text-slate-500" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  className="min-w-0 w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-slate-600 sm:text-base"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-950 px-3 transition focus-within:border-blue-500 sm:px-4">
                <Lock size={18} className="shrink-0 text-slate-500" />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="min-w-0 w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-slate-600 sm:text-base"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {message && (
              <div
                role="alert"
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400"
              >
                {message}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-semibold transition hover:bg-blue-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
            >
              {loading ? "Logging in..." : "Login to Account"}

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm leading-6 text-slate-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Create Account
            </Link>
          </p>

        </div>

        {/* Back to Home */}
        <Link
          to="/"
          className="mt-6 block text-center text-sm text-slate-500 transition hover:text-white"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Login;
