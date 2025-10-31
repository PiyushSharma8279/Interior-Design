import React from "react";

function OurBlog() {
    return (
        <div className="py-12 px-6 md:px-20 bg-gray-50">
            {/* Header */}
            <div className="flex justify-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 border-b-4 border-yellow-500 pb-2">
                    Our Blog
                </h2>
            </div>

            {/* Blog Grid */}
            <div className="grid md:grid-cols-2 gap-10">
                {/* Left Side - Image */}
                <div className="relative group overflow-hidden rounded-2xl shadow-lg">
                    <img
                        src="https://wpbim.themescamp.com/wp-content/uploads/2020/06/03-2.jpg"
                        alt="Blog Thumbnail"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-gray-800 text-white text-sm px-3 py-1 rounded-md">
                        February 26, 2020
                    </div>
                </div>

                {/* Right Side - Blog Info */}
                <div className="flex flex-col justify-center">
                    <div className="text-yellow-600 font-medium text-sm mb-2">
                        Design, Home Style
                    </div>
                    <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4 hover:text-yellow-600 cursor-pointer transition-colors">
                        In Good Taste: Mark Finlay Architects and Interiors
                    </h3>
                    <p className="text-gray-600 mb-6">
                        Council are celebrating the incredible achievement of the Companies
                        and Stakeholders. Due to BIM’s fast invasion in all over the world
                        specially in the North America Region, we are one of the top 10
                        nominated Consultants for Council Architecture.
                    </p>
                    <div className="flex items-center text-gray-500 text-sm gap-6">
                        <span>👤 Andres Alfaro</span>
                        <span>🏷️ Interior, Modern</span>
                        <span>💬 No Comments</span>
                        <span className="text-yellow-600 font-semibold cursor-pointer hover:underline">
                            Read More →
                        </span>
                    </div>
                </div>
                
            </div>
            
        </div>
    );
}

export default OurBlog;
