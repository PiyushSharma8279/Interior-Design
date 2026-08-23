import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import blogPosts from "../../data/blogPosts";

function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />
      <div className="bg-white text-gray-800 mt-24">
        <section className="bg-gray-900 text-white py-16 px-6 text-center">
          <p className="text-yellow-500 uppercase tracking-widest text-sm mb-2">
            Insights
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">Our Blog</h1>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Design ideas, budgeting tips, and behind-the-scenes from our projects.
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-2 gap-10">
          {blogPosts.map((post) => (
            <Link
              to={`/blog/${post.slug}`}
              key={post.slug}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={post.img}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-gray-800 text-white text-xs px-3 py-1 rounded-md">
                  {post.date}
                </div>
              </div>
              <div className="p-6">
                <div className="text-yellow-600 font-medium text-sm mb-2">
                  {post.tags.join(", ")}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">{post.excerpt}</p>
                <span className="text-yellow-600 font-semibold text-sm">
                  Read More →
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Blog;
