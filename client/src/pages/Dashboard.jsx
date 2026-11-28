
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
    Code2,
    User,
    FolderKanban,
    Palette,
    LogOut,
    ArrowRight,
    ExternalLink,
    Copy,
    Check,
    Globe,
} from "lucide-react";

function Dashboard() {
    const navigate = useNavigate();

    const [user] = useState(() => {
        try {
            const savedUser = sessionStorage.getItem("codefolioUser");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });

    const [copied, setCopied] = useState(false);

    const username = user?.name
        ? user.name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")
        : "developer";

    const portfolioLink = `${window.location.origin}/portfolio/${username}`;

    function handleLogout() {
        sessionStorage.removeItem("codefolioToken");
        sessionStorage.removeItem("codefolioUser");
        navigate("/login");
    }

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(portfolioLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Unable to copy. Please copy the link manually.");
        }
    }

    const dashboardCards = [
        {
            title: "My Profile",
            description: "Add your name, bio and social links.",
            icon: User,
            link: "/profile",
            action: "Manage Profile",
        },
        {
            title: "My Projects",
            description: "Showcase your development projects.",
            icon: FolderKanban,
            link: "/projects",
            action: "Manage Projects",
        },
        {
            title: "Templates",
            description: "Choose your portfolio design.",
            icon: Palette,
            link: "/templates",
            action: "Explore Templates",
        },
    ];

    return (
        <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">

            {/* Navbar */}
            <nav className="border-b border-slate-800 px-4 py-4 sm:px-6 lg:px-10">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

                    <Link to="/" className="flex min-w-0 items-center gap-2">
                        <Code2 size={27} className="shrink-0 text-blue-400" />

                        <span className="text-xl font-bold sm:text-2xl">
                            CodeFolio<span className="text-blue-400">.</span>
                        </span>
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800 sm:px-4"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>

                </div>
            </nav>

            <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">

                {/* Welcome */}
                <section className="mb-8 sm:mb-10">
                    <p className="text-sm font-medium text-blue-400">
                        Developer Dashboard
                    </p>

                    <h1 className="mt-3 wrap-break-word text-2xl font-bold sm:text-3xl md:text-4xl">
                        Welcome, {user?.name || "Developer"}!
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
                        Manage your profile, projects and portfolio templates.
                    </p>
                </section>

                {/* Portfolio Sharing */}
                <section className="mb-10 overflow-hidden rounded-2xl border border-blue-500/20 bg-linear-to-br from-blue-600/15 to-violet-600/10 p-5 sm:p-7 lg:p-8">

                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                        <div className="min-w-0 flex-1">
                            <div className="mb-3 flex items-center gap-2 text-blue-400">
                                <Globe size={21} className="shrink-0" />

                                <span className="text-xs font-semibold tracking-wider sm:text-sm">
                                    YOUR PUBLIC PORTFOLIO
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold sm:text-3xl">
                                Your Work. Your Identity.
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
                                Share your developer portfolio with the world.
                            </p>

                            <div className="mt-5 break-all rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-3 text-xs leading-6 text-blue-300 sm:px-4 sm:text-sm">
                                {portfolioLink}
                            </div>
                        </div>

                        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:min-w-52 lg:flex-col">

                            <Link
                                to={`/portfolio/${username}`}
                                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                            >
                                <ExternalLink size={17} />
                                View Portfolio
                            </Link>

                            <button
                                onClick={handleCopy}
                                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold transition hover:bg-slate-800"
                            >
                                {copied ? <Check size={17} /> : <Copy size={17} />}
                                {copied ? "Copied!" : "Copy Portfolio Link"}
                            </button>

                        </div>
                    </div>
                </section>

                {/* Workspace Heading */}
                <section className="mb-6">
                    <h2 className="text-xl font-bold sm:text-2xl">
                        Manage Your Workspace
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Everything you need to build your portfolio.
                    </p>
                </section>

                {/* Dashboard Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">

                    {dashboardCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <Link
                                key={card.title}
                                to={card.link}
                                className="group flex min-w-0 flex-col rounded-2xl border border-slate-800 bg-slate-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-500 sm:p-6 lg:p-7"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/10">
                                    <Icon size={27} className="text-blue-400" />
                                </div>

                                <h3 className="mt-5 text-lg font-semibold sm:text-xl">
                                    {card.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-slate-400">
                                    {card.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-blue-400">
                                    <span className="text-sm font-medium">
                                        {card.action}
                                    </span>

                                    <ArrowRight
                                        size={17}
                                        className="transition group-hover:translate-x-1"
                                    />
                                </div>
                            </Link>
                        );
                    })}

                </div>

                {/* Footer */}
                <footer className="mt-10 border-t border-slate-800 pt-6 text-center text-xs leading-6 text-slate-500 sm:mt-12 sm:text-sm">
                    CodeFolio Dashboard · Build your professional identity.
                </footer>

            </main>
        </div>
    );
}

export default Dashboard;
