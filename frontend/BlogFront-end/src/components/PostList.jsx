import { useEffect, useState } from "react";
import { getPosts, deletePost } from "../services/api";
import { Link } from "react-router-dom";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const res = await getPosts();
      setPosts(res.data);
    } catch (err) {
      setError("Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert("Failed to delete post.");
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  if (loading) return <p className="text-center mt-10 italic text-[#9A7D5A]">Loading posts...</p>;
  if (error)   return <p className="text-center mt-10 font-sans text-sm text-[#B4442C]">{error}</p>;
  if (!posts.length) return <p className="text-center mt-10 italic text-[#9A7D5A]">No posts yet.</p>;

  return (
    <div className="divide-y divide-[#E3D5BD]">
      {posts.map((post) => (
        <article key={post.id} className="py-7">
          <h2 className="text-2xl font-bold leading-snug mb-2">{post.title}</h2>
          <p className="text-[#5C4A36] leading-relaxed line-clamp-3">{post.content}</p>

          <div className="flex justify-between items-center mt-4">
            <p className="font-sans text-sm text-[#9A7D5A]">By {post.author}</p>

            <div className="flex items-center gap-3 font-sans text-sm">
              <Link
                to={`/edit/${post.id}`}
                className="text-[#7A5B3F] hover:text-[#C25E3A] hover:underline transition"
              >
                Edit
              </Link>
              <span className="text-[#E3D5BD]">·</span>
              <button
                onClick={() => handleDelete(post.id)}
                className="text-[#9A7D5A] hover:text-[#B4442C] hover:underline transition"
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default PostList;
