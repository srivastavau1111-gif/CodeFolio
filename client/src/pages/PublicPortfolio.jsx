
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "https://codefolio-backend-8fut.onrender.com/api/public";

const templateStyles = {
    1: {
        page: "bg-slate-950 text-white",
        nav: "border-slate-800",
        brand: "text-violet-400",
        accent: "bg-violet-600 hover:bg-violet-500",
        accentText: "text-violet-400",
        muted: "text-slate-400",
        heading: "text-white",
        card: "border-slate-800 bg-slate-900",
        tag: "border-violet-500/20 bg-violet-500/10 text-violet-300",
        contact: "bg-violet-600/10",
    },
    2: {
        page: "bg-white text-slate-900",
        nav: "border-slate-200",
        brand: "text-blue-600",
        accent: "bg-blue-600 hover:bg-blue-500",
        accentText: "text-blue-600",
        muted: "text-slate-600",
        heading: "text-slate-900",
        card: "border-slate-200 bg-slate-50",
        tag: "border-blue-200 bg-blue-50 text-blue-700",
        contact: "bg-blue-50",
    },
    3: {
        page: "bg-purple-950 text-white",
        nav: "border-purple-800",
        brand: "text-pink-400",
        accent: "bg-pink-600 hover:bg-pink-500",
        accentText: "text-pink-400",
        muted: "text-purple-200/70",
        heading: "text-white",
        card: "border-purple-800 bg-purple-900",
        tag: "border-pink-500/20 bg-pink-500/10 text-pink-300",
        contact: "bg-pink-500/10",
    },
    4: {
        page: "bg-blue-950 text-white",
        nav: "border-blue-800",
        brand: "text-cyan-400",
        accent: "bg-cyan-500 text-blue-950 hover:bg-cyan-400",
        accentText: "text-cyan-400",
        muted: "text-blue-200/70",
        heading: "text-white",
        card: "border-blue-800 bg-blue-900",
        tag: "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",
        contact: "bg-cyan-500/10",
    },
};

function PublicPortfolio() {
    const { username } = useParams();
    const navigate = useNavigate();

    const [profile, setProfile] = useState({});
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchPortfolio() {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `${API_URL}/${encodeURIComponent(username)}`
                );

                setProfile(response.data.profile || {});
                setProjects(response.data.projects || []);
            } catch (error) {
                console.error("Portfolio Loading Error:", error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load this portfolio."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchPortfolio();
    }, [username]);

    const skills = Array.isArray(profile.skills)
        ? profile.skills
        : [];

    const templateId = Number(profile.template) || 1;
    const theme = templateStyles[templateId] || templateStyles[1];

    function goBack() {
        if (window.history.state?.idx > 0) {
            navigate(-1);
        } else {
            navigate("/");
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center text-white">
                Loading Portfolio...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center text-white">
                <h1 className="text-2xl font-bold sm:text-3xl">
                    Portfolio Not Found
                </h1>

                <p className="mt-3 max-w-md wrap-break-word text-sm leading-6 text-slate-400 sm:text-base">
                    {error}
                </p>

                <button
                    onClick={goBack}
                    className="mt-6 min-h-12 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500 sm:text-base"
                >
                    ← Go Back
                </button>
            </div>
        );
    }

    return (
        <div className={`min-h-screen overflow-x-hidden ${theme.page}`}>

            {/* Navbar */}
            <nav className={`border-b px-3 py-3 sm:px-6 sm:py-4 md:px-8 ${theme.nav}`}>
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4">

                    <button
                        onClick={goBack}
                        className={`shrink-0 rounded-xl border px-3 py-2 text-xs transition hover:opacity-70 sm:px-4 sm:text-sm ${theme.nav} ${theme.muted}`}
                    >
                        ← Back
                    </button>

                    <h2 className={`min-w-0 text-base font-bold sm:text-xl ${theme.brand}`}>
                        CodeFolio.
                    </h2>

                    <a
                        href="#contact"
                        className={`shrink-0 rounded-xl px-3 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${theme.accent}`}
                    >
                        Contact
                    </a>

                </div>
            </nav>

            <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8">

                {/* Hero */}
                <section className="grid items-center gap-10 py-12 sm:gap-12 sm:py-16 md:min-h-150 md:grid-cols-2 md:py-20 lg:gap-16 lg:py-24">

                    <div className="min-w-0">
                        <p className={`mb-4 text-xs font-semibold tracking-widest sm:text-sm ${theme.brand}`}>
                            HELLO, I'M
                        </p>

                        <h1 className={`wrap-break-word text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl ${theme.heading}`}>
                            {profile.name || "Your Name"}
                        </h1>

                        <h2 className={`mt-4 wrap-break-word text-lg font-semibold sm:text-xl md:text-2xl ${theme.muted}`}>
                            {profile.title || "Developer"}
                        </h2>

                        <p className={`mt-5 max-w-xl wrap-break-word text-sm leading-7 sm:mt-6 sm:text-base sm:leading-8 ${theme.muted}`}>
                            {profile.bio ||
                                "Welcome to my portfolio. I love building creative digital experiences."}
                        </p>

                        <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">

                            <a
                                href="#projects"
                                className={`flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition sm:text-base ${theme.accent}`}
                            >
                                View My Work
                            </a>

                            {profile.resume && (
                                <a
                                    href={profile.resume}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`flex min-h-12 items-center justify-center rounded-xl border px-6 py-3 text-sm font-semibold transition hover:opacity-70 sm:text-base ${theme.nav}`}
                                >
                                    My Resume
                                </a>
                            )}

                        </div>
                    </div>

                    {/* Profile Image */}
                    <div className="flex w-full justify-center px-2">
                        {profile.image ? (
                            <img
                                src={profile.image}
                                alt={profile.name || "Developer"}
                                className={`aspect-square w-full max-w-64 rounded-3xl border-4 object-cover shadow-xl sm:max-w-80 lg:max-w-90 ${theme.nav}`}
                            />
                        ) : (
                            <div className={`flex aspect-square w-full max-w-64 items-center justify-center rounded-3xl text-6xl sm:max-w-80 sm:text-7xl lg:max-w-90 ${theme.card}`}>
                                👨‍💻
                            </div>
                        )}
                    </div>

                </section>

                {/* About */}
                <section className={`border-t py-14 sm:py-16 md:py-20 ${theme.nav}`}>
                    <h2 className={`text-2xl font-bold sm:text-3xl ${theme.heading}`}>
                        About Me
                    </h2>

                    <p className={`mt-5 max-w-3xl wrap-break-word text-sm leading-7 sm:text-base sm:leading-8 ${theme.muted}`}>
                        {profile.bio ||
                            "Add your introduction from your CodeFolio profile settings."}
                    </p>
                </section>

                {/* Skills */}
                <section className={`border-t py-14 sm:py-16 md:py-20 ${theme.nav}`}>
                    <h2 className={`text-2xl font-bold sm:text-3xl ${theme.heading}`}>
                        My Skills
                    </h2>

                    {skills.length > 0 ? (
                        <div className="mt-7 flex flex-wrap gap-2 sm:gap-3">
                            {skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className={`max-w-full wrap-break-word rounded-xl border px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm ${theme.tag}`}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className={`mt-5 text-sm sm:text-base ${theme.muted}`}>
                            Add your skills from your profile settings.
                        </p>
                    )}
                </section>

                {/* Projects */}
                <section
                    id="projects"
                    className={`scroll-mt-6 border-t py-14 sm:scroll-mt-8 sm:py-16 md:py-20 ${theme.nav}`}
                >
                    <h2 className={`text-2xl font-bold sm:text-3xl ${theme.heading}`}>
                        Featured Projects
                    </h2>

                    <p className={`mt-3 text-sm sm:text-base ${theme.muted}`}>
                        Some projects I have worked on.
                    </p>

                    {projects.length > 0 ? (
                        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">

                            {projects.map((project) => (
                                <div
                                    key={project._id}
                                    className={`flex min-w-0 flex-col rounded-2xl border p-5 transition hover:opacity-90 sm:p-6 ${theme.card}`}
                                >
                                    <h3 className={`wrap-break-word text-lg font-semibold sm:text-xl ${theme.heading}`}>
                                        {project.title}
                                    </h3>

                                    <p className={`mt-3 flex-1 wrap-break-word text-sm leading-7 ${theme.muted}`}>
                                        {project.description}
                                    </p>

                                    {project.technologies && (
                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {project.technologies.split(",").map((tech, index) => (
                                                <span
                                                    key={index}
                                                    className={`max-w-full wrap-break-word rounded-lg px-3 py-1 text-xs ${theme.tag}`}
                                                >
                                                    {tech.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={`mt-6 inline-flex min-h-10 items-center text-sm font-semibold transition hover:opacity-70 ${theme.accentText}`}
                                        >
                                            View Project ↗
                                        </a>
                                    )}
                                </div>
                            ))}

                        </div>
                    ) : (
                        <p className={`mt-6 text-sm sm:text-base ${theme.muted}`}>
                            No projects added yet.
                        </p>
                    )}
                </section>

                {/* Contact */}
                <section
                    id="contact"
                    className={`scroll-mt-6 border-t py-14 sm:scroll-mt-8 sm:py-16 md:py-20 ${theme.nav}`}
                >
                    <div className={`rounded-2xl p-6 text-center sm:rounded-3xl sm:p-10 md:p-12 ${theme.contact}`}>

                        <h2 className={`text-2xl font-bold sm:text-3xl ${theme.heading}`}>
                            Let's Work Together
                        </h2>

                        <p className={`mx-auto mt-4 max-w-xl text-sm leading-7 sm:text-base ${theme.muted}`}>
                            Have a project or opportunity? Feel free to connect with me.
                        </p>

                        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

                            {profile.github && (
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`flex min-h-12 items-center justify-center rounded-xl border px-5 py-3 text-sm transition hover:opacity-70 ${theme.nav}`}
                                >
                                    GitHub ↗
                                </a>
                            )}

                            {profile.linkedin && (
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`flex min-h-12 items-center justify-center rounded-xl border px-5 py-3 text-sm transition hover:opacity-70 ${theme.nav}`}
                                >
                                    LinkedIn ↗
                                </a>
                            )}

                        </div>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className={`border-t px-4 py-6 text-center text-xs leading-6 sm:py-7 sm:text-sm ${theme.nav} ${theme.muted}`}>
                © {new Date().getFullYear()} {profile.name || "Developer"}. Built with CodeFolio.
            </footer>

        </div>
    );
}

export default PublicPortfolio;
