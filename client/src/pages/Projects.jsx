
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "https://codefolio-backend-8fut.onrender.com/api/projects";

const emptyForm = {
    title: "",
    description: "",
    technologies: "",
    link: "",
};

function Projects() {
    const [projects, setProjects] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    const token = sessionStorage.getItem("codefolioToken");

    const headers = {
        Authorization: `Bearer ${token}`,
    };

    useEffect(() => {
        async function fetchProjects() {
            if (!token) {
                setMessage("Please login first.");
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(API_URL, { headers });
                setProjects(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.message || "Unable to load projects."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchProjects();
    }, [token]);

    function handleChange(e) {
        setForm((previous) => ({
            ...previous,
            [e.target.name]: e.target.value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!form.title.trim() || !form.description.trim()) {
            setMessage("Please enter project title and description.");
            return;
        }

        setSaving(true);
        setMessage("");

        try {
            if (editingId) {
                const response = await axios.put(
                    `${API_URL}/${editingId}`,
                    form,
                    { headers }
                );

                setProjects((previous) =>
                    previous.map((project) =>
                        project._id === editingId ? response.data.project : project
                    )
                );

                setMessage("Project updated successfully!");
            } else {
                const response = await axios.post(API_URL, form, { headers });

                setProjects((previous) => [
                    response.data.project,
                    ...previous,
                ]);

                setMessage("Project added successfully!");
            }

            setForm(emptyForm);
            setEditingId(null);
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to save project."
            );
        } finally {
            setSaving(false);
        }
    }

    function editProject(project) {
        setForm({
            title: project.title || "",
            description: project.description || "",
            technologies: project.technologies || "",
            link: project.link || "",
        });

        setEditingId(project._id);
        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

    async function deleteProject(id) {
        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            await axios.delete(`${API_URL}/${id}`, { headers });

            setProjects((previous) =>
                previous.filter((project) => project._id !== id)
            );

            if (editingId === id) {
                setEditingId(null);
                setForm(emptyForm);
            }

            setMessage("Project deleted successfully!");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to delete project."
            );
        }
    }

    function cancelEdit() {
        setEditingId(null);
        setForm(emptyForm);
        setMessage("");
    }

    return (
        <div className="min-h-screen overflow-x-hidden bg-slate-950 px-4 py-6 text-white sm:px-6 sm:py-10 lg:px-8">

            <div className="mx-auto w-full max-w-5xl">

                {/* Back Link */}
                <Link
                    to="/dashboard"
                    className="mb-6 inline-flex text-sm text-slate-400 transition hover:text-white"
                >
                    ← Back to Dashboard
                </Link>

                {/* Heading */}
                <div className="mb-7 sm:mb-8">
                    <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
                        My Projects
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
                        Showcase the projects you have built.
                    </p>
                </div>

                {/* Message */}
                {message && (
                    <div
                        role="status"
                        className="mb-5 wrap-break-word rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-slate-300 sm:p-4"
                    >
                        {message}
                    </div>
                )}

                {/* Project Form */}
                <form
                    onSubmit={handleSubmit}
                    className="mb-10 space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl sm:space-y-6 sm:p-6 md:p-7"
                >
                    <h2 className="text-lg font-semibold sm:text-xl">
                        {editingId ? "Edit Project" : "Add New Project"}
                    </h2>

                    {/* Project Name */}
                    <div>
                        <label
                            htmlFor="title"
                            className="mb-2 block text-sm font-medium text-slate-300"
                        >
                            Project Name
                        </label>

                        <input
                            id="title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. E-commerce Website"
                            className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-500 sm:px-4 sm:text-base"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-slate-300"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Describe your project..."
                            className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-600 focus:border-violet-500 sm:px-4 sm:text-base"
                        />
                    </div>

                    {/* Technologies */}
                    <div>
                        <label
                            htmlFor="technologies"
                            className="mb-2 block text-sm font-medium text-slate-300"
                        >
                            Technologies Used
                        </label>

                        <input
                            id="technologies"
                            name="technologies"
                            value={form.technologies}
                            onChange={handleChange}
                            placeholder="React, Node.js, MongoDB..."
                            className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-500 sm:px-4 sm:text-base"
                        />
                    </div>

                    {/* Live URL */}
                    <div>
                        <label
                            htmlFor="link"
                            className="mb-2 block text-sm font-medium text-slate-300"
                        >
                            Live Project URL
                        </label>

                        <input
                            id="link"
                            type="url"
                            name="link"
                            value={form.link}
                            onChange={handleChange}
                            placeholder="https://yourproject.com"
                            className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-500 sm:px-4 sm:text-base"
                        />
                    </div>

                    {/* Form Buttons */}
                    <div className="flex flex-col gap-3 sm:flex-row">

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:text-base"
                        >
                            {saving
                                ? "Saving..."
                                : editingId
                                    ? "Update Project"
                                    : "Add Project"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="min-h-12 w-full rounded-xl border border-slate-700 px-6 py-3 text-sm transition hover:bg-slate-800 sm:w-auto sm:text-base"
                            >
                                Cancel
                            </button>
                        )}

                    </div>
                </form>

                {/* Projects Heading */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold sm:text-xl">
                        Your Projects
                    </h2>

                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400 sm:text-sm">
                        {projects.length} Projects
                    </span>
                </div>

                {/* Projects Content */}
                {loading ? (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-sm text-slate-400 sm:p-10">
                        Loading projects...
                    </div>
                ) : projects.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-700 p-7 text-center sm:p-10">
                        <p className="text-base font-medium sm:text-lg">
                            No projects yet
                        </p>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Add your first project using the form above.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">

                        {projects.map((project) => (
                            <div
                                key={project._id}
                                className="flex min-w-0 flex-col rounded-2xl border border-slate-800 bg-slate-900 p-5 transition hover:border-violet-500/50 sm:p-6"
                            >
                                <h3 className="wrap-break-word text-lg font-semibold sm:text-xl">
                                    {project.title}
                                </h3>

                                <p className="mt-3 wrap-break-word text-sm leading-6 text-slate-400">
                                    {project.description}
                                </p>

                                {project.technologies && (
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {project.technologies.split(",").map((tech, index) => (
                                            <span
                                                key={index}
                                                className="max-w-full wrap-break-word rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                                            >
                                                {tech.trim()}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Project Actions */}
                                <div className="mt-auto flex flex-wrap gap-2 pt-6">

                                    <button
                                        type="button"
                                        onClick={() => editProject(project)}
                                        className="min-h-10 flex-1 rounded-lg border border-slate-700 px-3 py-2 text-sm transition hover:bg-slate-800 sm:flex-none sm:px-4"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => deleteProject(project._id)}
                                        className="min-h-10 flex-1 rounded-lg border border-red-500/30 px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10 sm:flex-none sm:px-4"
                                    >
                                        Delete
                                    </button>

                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex min-h-10 w-full items-center justify-center rounded-lg bg-violet-600 px-4 py-2 text-sm transition hover:bg-violet-500 sm:w-auto"
                                        >
                                            View Project ↗
                                        </a>
                                    )}

                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* Footer */}
                <footer className="mt-10 border-t border-slate-800 pt-6 text-center text-xs leading-6 text-slate-500 sm:mt-12 sm:text-sm">
                    CodeFolio · Build your professional identity.
                </footer>

            </div>
        </div>
    );
}

export default Projects;
