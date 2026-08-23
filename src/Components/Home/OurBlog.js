import React from "react";
import { Link } from "react-router-dom";
import blogPosts from "../../data/blogPosts";

function OurBlog() {
    const post = blogPosts[0];
    return (
        <div className="py-12 px-6 md:px-20 bg-gray-50">
            {/* Header */}
            <div className="flex justify-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 border-b-4 border-yellow-500 pb-2">
                    Our Blog
                </h2>
            </div>

            {/* Blog Grid */}
            <Link to={`/blog/${post.slug}`} className="grid md:grid-cols-2 gap-10">
                {/* Left Side - Image */}
                <div className="relative group overflow-hidden rounded-2xl shadow-lg">
                    <img
                        src={post.img}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-gray-800 text-white text-sm px-3 py-1 rounded-md">
                        {post.date}
                    </div>
                </div>

                {/* Right Side - Blog Info */}
                <div className="flex flex-col justify-center">
                    <div className="text-yellow-600 font-medium text-sm mb-2">
                        {post.tags.join(", ")}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4 hover:text-yellow-600 cursor-pointer transition-colors">
                        {post.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                        {post.excerpt}
                    </p>
                    <div className="flex items-center text-gray-500 text-sm gap-6">
                        <span>👤 {post.author}</span>
                        <span className="text-yellow-600 font-semibold hover:underline">
                            Read More →
                        </span>
                    </div>
                </div>

            </Link>

            <div className="text-center mt-10">
                <Link to="/blog" className="text-yellow-600 font-semibold hover:underline">
                    View All Posts →
                </Link>
            </div>

        </div>
    );
}

export default OurBlog;
