
import { Link } from "react-router-dom";
import {
    Code2,
    ArrowRight,
    Palette,
    Zap,
    Menu,
    X,
    FolderKanban,
} from "lucide-react";
import { useState } from "react";

function Home() {
    const [menuOpen, setMenuOpen] = useState(false);

    const features = [
        {
            icon: Palette,
            title: "Beautiful Templates",
            description:
                "Choose from professional portfolio designs that match your personality.",
        },
        {
            icon: Code2,
            title: "Showcase Projects",
            description:
                "Display your development projects, technologies and live project links.",
        },
        {
            icon: Zap,
            title: "Easy Portfolio Builder",
            description:
                "Build and manage your professional portfolio from one simple dashboard.",
        },
    ];

    return (
        <div className="min-h-screen overflow-hidden bg-slate-950 text-white">
            {/* Navbar */}
            <nav className="relative z-20 border-b border-slate-800 bg-slate-950/95 px-4 py-4 sm:px-6 lg:px-10">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <Code2 size={28} className="text-blue-400" />
                        <span className="text-xl font-bold sm:text-2xl">
                            CodeFolio<span className="text-blue-400">.</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-7 sm:flex">
                        <Link
                            to="/login"
                            className="text-sm text-slate-300 transition hover:text-white"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-500"
                        >
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg border border-slate-700 p-2 text-slate-300 sm:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {menuOpen && (
                    <div className="absolute left-0 right-0 top-full border-b border-slate-800 bg-slate-950 p-5 shadow-xl sm:hidden">
                        <div className="flex flex-col gap-4">
                            <Link
                                to="/login"
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-900"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold hover:bg-blue-500"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <main>
                <section className="relative px-4 pb-16 pt-20 text-center sm:px-6 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32">
                    <div className="pointer-events-none absolute left-1/2 top-20 z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl sm:h-96 sm:w-96" />

                    <div className="relative mx-auto max-w-5xl">
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs text-blue-300 sm:px-4 sm:text-sm">
                            <Code2 size={16} />
                            Your developer journey starts here
                        </div>

                        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                            Build Your Developer
                            <span className="mt-1 block text-blue-400">
                                Portfolio in Minutes.
                            </span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
                            Create a beautiful professional portfolio without writing
                            complicated code. Showcase your skills, projects and experience
                            with CodeFolio.
                        </p>

                        <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
                            <Link
                                to="/register"
                                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold transition hover:bg-blue-500 sm:px-7 sm:py-4"
                            >
                                Create Your Portfolio
                                <ArrowRight size={19} />
                            </Link>

                            <a
                                href="#features"
                                className="rounded-xl border border-slate-700 px-6 py-3.5 font-semibold transition hover:border-slate-500 hover:bg-slate-900 sm:px-7 sm:py-4"
                            >
                                Explore Features
                            </a>
                        </div>

                        {/* Hero Preview */}
                        <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-2xl shadow-blue-950/20 sm:mt-20 sm:p-6">
                            <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
                                <span className="h-3 w-3 rounded-full bg-red-400" />
                                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                                <span className="h-3 w-3 rounded-full bg-green-400" />
                                <span className="ml-3 text-xs text-slate-500">
                                    my-portfolio.com
                                </span>
                            </div>

                            <div className="grid items-center gap-6 px-2 py-8 text-left sm:grid-cols-2 sm:px-6 sm:py-12">
                                <div>
                                    <p className="text-sm font-medium text-blue-400">
                                        Hello, I'm a Developer
                                    </p>
                                    <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                                        Turning Ideas Into Digital Experiences.
                                    </h2>
                                    <p className="mt-4 text-sm leading-6 text-slate-400">
                                        A place to showcase skills, projects and creative work.
                                    </p>
                                    <p className="mt-6 text-sm font-medium text-blue-400">
                                        Personal Portfolio Preview
                                    </p>
                                </div>

                                <div className="flex justify-center">
                                    <div className="flex h-36 w-36 items-center justify-center rounded-3xl border border-blue-500/30 bg-blue-500/10 sm:h-48 sm:w-48">
                                        <FolderKanban
                                            size={75}
                                            className="text-blue-400 sm:h-24 sm:w-24"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section
                    id="features"
                    className="scroll-mt-8 border-t border-slate-800 bg-slate-900/30 px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
                            <p className="text-sm font-semibold text-blue-400">
                                WHY CODEFOLIO?
                            </p>

                            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                                Everything You Need
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                                Create, customize and share your developer identity in one place.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <div
                                        key={feature.title}
                                        className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 sm:p-8"
                                    >
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 transition group-hover:bg-blue-500/20">
                                            <Icon size={30} className="text-blue-400" />
                                        </div>

                                        <h3 className="mt-6 text-xl font-semibold">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-slate-400">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="px-4 py-16 sm:px-6 sm:py-20">
                    <div className="mx-auto max-w-5xl rounded-3xl border border-blue-500/20 bg-linear-to-br from-blue-600/15 to-violet-600/10 px-5 py-12 text-center sm:px-10 sm:py-16">
                        <h2 className="text-3xl font-bold sm:text-4xl">
                            Ready to Build Your Portfolio?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                            Start creating your professional developer identity with CodeFolio.
                        </p>

                        <Link
                            to="/register"
                            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold transition hover:bg-blue-500"
                        >
                            Get Started Free
                            <ArrowRight size={19} />
                        </Link>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800 px-4 py-7 text-center text-xs text-slate-500 sm:px-6 sm:text-sm">
                © 2026 CodeFolio. Built for developers.
            </footer>
        </div>
    );
}

export default Home;
