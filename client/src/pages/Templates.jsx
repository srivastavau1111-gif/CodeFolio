
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "https://codefolio-backend-8fut.onrender.com/api/profile";

const templates = [
  {
    id: 1,
    name: "Modern Dark",
    description: "A clean and professional dark portfolio.",
    style: "bg-slate-950",
    accent: "bg-violet-500",
    text: "text-white",
  },
  {
    id: 2,
    name: "Minimal Light",
    description: "Simple, elegant and minimal design.",
    style: "bg-white",
    accent: "bg-blue-500",
    text: "text-slate-900",
  },
  {
    id: 3,
    name: "Creative Purple",
    description: "A bold design for creative developers.",
    style: "bg-purple-950",
    accent: "bg-pink-500",
    text: "text-white",
  },
  {
    id: 4,
    name: "Professional Blue",
    description: "A corporate and professional look.",
    style: "bg-blue-950",
    accent: "bg-cyan-400",
    text: "text-white",
  },
];

function Templates() {
  const [selected, setSelected] = useState(1);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const token = sessionStorage.getItem("codefolioToken");

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await axios.get(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const savedTemplate = Number(response.data.template) || 1;
        setSelected(savedTemplate);
      } catch (error) {
        console.error("Template Loading Error:", error);
        setMessage("Unable to load your selected template.");
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchProfile();
    } else {
      setMessage("Please login first.");
      setLoading(false);
    }
  }, [token]);

  async function selectTemplate(id) {
    setSaving(true);
    setMessage("");

    try {
      await axios.put(
        API_URL,
        { template: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSelected(id);
      setMessage("Template saved successfully!");
    } catch (error) {
      console.error("Template Saving Error:", error);
      setMessage(
        error.response?.data?.message || "Unable to save template."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading Templates...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/dashboard"
          className="mb-6 inline-block text-sm text-slate-400 hover:text-white"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Portfolio Templates
          </h1>

          <p className="mt-2 text-slate-400">
            Choose a design that represents your personality.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-300">
            {message}
          </div>
        )}

        <div className="grid gap-7 sm:grid-cols-2">

          {templates.map((template) => (
            <div
              key={template.id}
              className={`overflow-hidden rounded-2xl border ${
                selected === template.id
                  ? "border-violet-500"
                  : "border-slate-800"
              } bg-slate-900`}
            >

              {/* Preview */}
              <div className={`${template.style} p-5`}>
                <div className="mb-5 flex items-center justify-between">
                  <div className={`h-3 w-20 rounded ${template.accent}`} />

                  <div className="flex gap-2">
                    <div className={`h-2 w-8 rounded ${template.accent} opacity-60`} />
                    <div className={`h-2 w-8 rounded ${template.accent} opacity-60`} />
                  </div>
                </div>

                <div className="flex min-h-48 items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <div className={`mb-3 h-2 w-20 rounded ${template.accent}`} />

                    <h2 className={`${template.text} text-xl font-bold`}>
                      Hello, I'm Developer
                    </h2>

                    <p className={`${template.text} mt-2 text-xs opacity-60`}>
                      Building digital experiences with code.
                    </p>

                    <div className={`mt-4 h-7 w-20 rounded ${template.accent}`} />
                  </div>

                  <div className={`h-24 w-24 shrink-0 rounded-2xl ${template.accent} opacity-30`} />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  <div className={`h-12 rounded-lg ${template.accent} opacity-20`} />
                  <div className={`h-12 rounded-lg ${template.accent} opacity-20`} />
                  <div className={`h-12 rounded-lg ${template.accent} opacity-20`} />
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {template.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      {template.description}
                    </p>
                  </div>

                  {selected === template.id && (
                    <span className="whitespace-nowrap rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                      Selected
                    </span>
                  )}
                </div>

                <button
                  onClick={() => selectTemplate(template.id)}
                  disabled={saving || selected === template.id}
                  className={`mt-5 w-full rounded-xl px-4 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                    selected === template.id
                      ? "border border-violet-500 bg-violet-500/10 text-violet-300"
                      : "bg-violet-600 text-white hover:bg-violet-500"
                  }`}
                >
                  {saving
                    ? "Saving..."
                    : selected === template.id
                    ? "Selected Template"
                    : "Choose Template"}
                </button>
              </div>

            </div>
          ))}

        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Your selected template is saved to your account.
        </p>

      </div>
    </div>
  );
}

export default Templates;
