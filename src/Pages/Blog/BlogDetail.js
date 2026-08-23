import React, { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import blogPosts from "../../data/blogPosts";

function BlogDetail() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <>
      <Header />
      <div className="bg-white text-gray-800 mt-24">
        <section
          className="h-[50vh] bg-cover bg-center flex items-end relative"
          style={{ backgroundImage: `url(${post.img})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          <div className="relative z-10 max-w-3xl mx-auto px-6 pb-10 text-white">
            <p className="text-yellow-400 text-sm mb-2">{post.date} • {post.author}</p>
            <h1 className="text-3xl sm:text-4xl font-bold">{post.title}</h1>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 py-14">
          <div className="flex gap-3 mb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs uppercase tracking-wide text-yellow-700 bg-yellow-50 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
            {post.content}
          </p>

          <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link to="/blog" className="text-yellow-600 font-semibold hover:underline">
              ← Back to all posts
            </Link>
            <Link
              to="/contact"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg transition"
            >
              Discuss Your Project
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

export default BlogDetail;
