
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Code2, User, Mail, Lock, ArrowRight } from "lucide-react";
import axios from "axios";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(e) {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await axios.post(
                "https://codefolio-backend-8fut.onrender.com/api/auth/register",
                {
                    name,
                    email,
                    password,
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white sm:px-6 sm:py-12">
            <div className="w-full max-w-md">

                {/* Logo */}
                <Link
                    to="/"
                    className="mb-7 flex items-center justify-center gap-2 sm:mb-10"
                >
                    <Code2 size={28} className="shrink-0 text-blue-400 sm:h-8 sm:w-8" />

                    <span className="text-2xl font-bold sm:text-3xl">
                        CodeFolio<span className="text-blue-400">.</span>
                    </span>
                </Link>

                {/* Register Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl sm:p-8">

                    <h1 className="text-center text-2xl font-bold sm:text-3xl">
                        Create Account
                    </h1>

                    <p className="mb-7 mt-3 text-center text-sm text-slate-400 sm:mb-8 sm:text-base">
                        Start building your developer portfolio.
                    </p>

                    <form onSubmit={handleRegister} className="space-y-5">

                        {/* Full Name */}
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Full Name
                            </label>

                            <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-slate-950 px-3 transition focus-within:border-blue-500 sm:px-4">
                                <User size={18} className="shrink-0 text-slate-500" />

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your full name"
                                    className="min-w-0 w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-600 sm:text-base"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Email Address
                            </label>

                            <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-slate-950 px-3 transition focus-within:border-blue-500 sm:px-4">
                                <Mail size={18} className="shrink-0 text-slate-500" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="min-w-0 w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-600 sm:text-base"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">
                                Password
                            </label>

                            <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 bg-slate-950 px-3 transition focus-within:border-blue-500 sm:px-4">
                                <Lock size={18} className="shrink-0 text-slate-500" />

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a password"
                                    className="min-w-0 w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-600 sm:text-base"
                                    minLength={8}
                                    required
                                />
                            </div>

                            <p className="mt-2 text-xs text-slate-500">
                                Password must be at least 8 characters.
                            </p>
                        </div>

                        {/* Message */}
                        {message && (
                            <p
                                role="status"
                                className="wrap-break-word rounded-lg bg-slate-800 px-3 py-3 text-center text-sm text-blue-400"
                            >
                                {message}
                            </p>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                            {!loading && <ArrowRight size={18} />}
                        </button>

                    </form>

                    {/* Login Link */}
                    <p className="mt-6 text-center text-sm text-slate-400 sm:mt-7">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-blue-400 transition hover:text-blue-300"
                        >
                            Login
                        </Link>
                    </p>

                </div>

                {/* Back Home */}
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

export default Register;
