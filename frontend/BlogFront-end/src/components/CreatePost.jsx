import { useState } from "react";
import { createPost } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();

  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!post.title.trim() || !post.content.trim() || !post.author.trim()) {
      setError("All fields are required.");
      return;
    }

    try {
      setSubmitting(true);
      await createPost(post);
      navigate("/");
    } catch {
      setError("Failed to create post. Please try again.");
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full font-sans text-[15px] bg-white border border-[#D8C7AB] focus:border-[#C25E3A] focus:ring-2 focus:ring-[#C25E3A]/20 outline-none p-3 rounded-lg transition";
  const labelClass =
    "block font-sans text-xs font-semibold uppercase tracking-wide text-[#7A5B3F] mb-1.5";

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#2B2118] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-[#FFFDF8] border border-[#E3D5BD] p-8 rounded-xl"
      >
        <Link
          to="/"
          className="inline-block font-sans text-sm text-[#7A5B3F] hover:text-[#C25E3A] hover:underline transition mb-5"
        >
          ← Back to posts
        </Link>

        <h2 className="text-3xl font-bold mb-6">
          Create New Post
        </h2>

        {/* Error Banner */}
        {error && (
          <p className="text-[#B4442C] font-sans text-sm mb-4">{error}</p>
        )}

        <div className="mb-4">
          <label className={labelClass}>Title</label>
          <input
            name="title"
            value={post.title}
            placeholder="Enter post title"
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="mb-4">
          <label className={labelClass}>Content</label>
          <textarea
            name="content"
            value={post.content}
            rows="8"
            placeholder="Write your content here..."
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="mb-6">
          <label className={labelClass}>Author</label>
          <input
            name="author"
            value={post.author}
            placeholder="Your name"
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#C25E3A] hover:bg-[#A94E2F] disabled:opacity-50 text-white font-sans font-semibold py-3 rounded-lg transition"
        >
          {submitting ? "Publishing..." : "Publish Post"}
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
