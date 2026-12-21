import PostList from "../components/PostList";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#2B2118]">

      {/* Navbar */}
      <div className="border-b-2 border-[#2B2118]">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Blog App</h1>

          <Link
            to="/create"
            className="bg-[#C25E3A] hover:bg-[#A94E2F] transition text-white font-sans text-sm font-semibold px-4 py-2 rounded-lg"
          >
            + Create Post
          </Link>
        </div>
      </div>

      {/* Content Area */}
      <main className="max-w-3xl mx-auto px-6 py-10">
        <h2 className="text-xl italic text-[#7A5B3F] mb-2">
          Latest Posts
        </h2>

        <PostList />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E3D5BD] mt-6">
        <p className="max-w-5xl mx-auto px-6 py-6 text-center font-sans text-sm text-[#9A7D5A]">
          Blog App — by Apoorv
        </p>
      </footer>

    </div>
  );
}

export default Home;
