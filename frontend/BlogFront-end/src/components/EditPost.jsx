import { useEffect, useState } from "react";
import { getPost, updatePost } from "../services/api";
import { Link, useParams, useNavigate } from "react-router-dom";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const res = await getPost(id);
        setPost(res.data);
      } catch {
        setError("Failed to load post.");
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [id]);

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
      await updatePost(id, post);
      navigate("/");
    } catch {
      setError("Failed to update post.");
      setSubmitting(false);
    }
  };

  if (loading) return <p className="min-h-screen bg-[#FAF6EF] text-center mt-10 italic text-[#9A7D5A]">Loading post...</p>;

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

        <h2 className="text-3xl font-bold mb-6">Edit Post</h2>

        {/* Error Banner */}
        {error && (
          <p className="text-[#B4442C] font-sans text-sm mb-4">{error}</p>
        )}

        <div className="mb-4">
          <label className={labelClass}>Title</label>
          <input
            name="title"
            value={post.title}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="mb-4">
          <label className={labelClass}>Content</label>
          <textarea
            name="content"
            rows="8"
            value={post.content}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="mb-6">
          <label className={labelClass}>Author</label>
          <input
            name="author"
            value={post.author}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-[#C25E3A] hover:bg-[#A94E2F] disabled:opacity-50 text-white font-sans font-semibold py-3 rounded-lg transition"
          >
            {submitting ? "Updating..." : "Update Post"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            disabled={submitting}
            className="border border-[#D8C7AB] hover:bg-[#FAF6EF] disabled:opacity-50 text-[#7A5B3F] font-sans font-semibold px-6 py-3 rounded-lg transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditPost;
