
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = "https://codefolio-backend-8fut.onrender.com/api/profile";

const emptyForm = {
  title: "",
  bio: "",
  image: "",
  github: "",
  linkedin: "",
  resume: "",
  skills: "",
};

function Profile() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const token = sessionStorage.getItem("codefolioToken");

  useEffect(() => {
    async function fetchProfile() {
      if (!token) {
        setMessage("Please login first.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const profile = response.data;

        setForm({
          title: profile.title || "",
          bio: profile.bio || "",
          image: profile.image || "",
          github: profile.github || "",
          linkedin: profile.linkedin || "",
          resume: profile.resume || "",
          skills: Array.isArray(profile.skills)
            ? profile.skills.join(", ")
            : "",
        });
      } catch (error) {
        console.error("Profile Loading Error:", error);

        setMessage(
          error.response?.data?.message ||
            "Unable to load profile. Please login again."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [token]);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!token) {
      setMessage("Please login again.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const profileData = {
        ...form,
        skills: form.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const response = await axios.put(API_URL, profileData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const savedProfile = response.data.profile;

      setForm({
        title: savedProfile.title || "",
        bio: savedProfile.bio || "",
        image: savedProfile.image || "",
        github: savedProfile.github || "",
        linkedin: savedProfile.linkedin || "",
        resume: savedProfile.resume || "",
        skills: Array.isArray(savedProfile.skills)
          ? savedProfile.skills.join(", ")
          : "",
      });

      setMessage("Profile saved successfully!");
    } catch (error) {
      console.error("Profile Saving Error:", error);

      setMessage(
        error.response?.data?.message || "Unable to save profile."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center text-sm text-white sm:text-base">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 px-4 py-6 text-white sm:px-6 sm:py-10 lg:px-8">

      <div className="mx-auto w-full max-w-3xl">

        {/* Back Link */}
        <Link
          to="/dashboard"
          className="mb-6 inline-flex items-center text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="mb-7 sm:mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
            Create your professional developer profile.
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

        {/* Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl sm:space-y-6 sm:p-7 md:p-8"
        >

          {/* Input Fields */}
          {[
            {
              label: "Professional Title",
              name: "title",
              placeholder: "Full Stack Developer",
              type: "text",
            },
            {
              label: "Profile Image URL",
              name: "image",
              placeholder: "https://example.com/image.jpg",
              type: "url",
            },
            {
              label: "GitHub URL",
              name: "github",
              placeholder: "https://github.com/username",
              type: "url",
            },
            {
              label: "LinkedIn URL",
              name: "linkedin",
              placeholder: "https://linkedin.com/in/username",
              type: "url",
            },
            {
              label: "Resume URL",
              name: "resume",
              placeholder: "https://example.com/resume.pdf",
              type: "url",
            },
            {
              label: "Skills",
              name: "skills",
              placeholder: "React, JavaScript, Node.js, MongoDB",
              type: "text",
            },
          ].map((field) => (
            <div key={field.name} className="min-w-0">
              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                {field.label}
              </label>

              <input
                id={field.name}
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className="w-full min-w-0 rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-blue-500 sm:px-4 sm:text-base"
              />
            </div>
          ))}

          {/* About Me */}
          <div>
            <label
              htmlFor="bio"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              About Me
            </label>

            <textarea
              id="bio"
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows={5}
              placeholder="Write something about yourself..."
              className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-600 focus:border-blue-500 sm:px-4 sm:text-base"
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            disabled={saving}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-500 sm:text-sm">
          CodeFolio · Build your professional identity.
        </p>

      </div>
    </div>
  );
}

export default Profile;
