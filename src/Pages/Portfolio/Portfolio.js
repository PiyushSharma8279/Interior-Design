import React, { useEffect, useMemo, useState } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";

const CATEGORIES = ["All", "Residential", "Commercial", "Hospital", "Kitchen & Living"];

const projects = [
  { title: "Modern Family Living", category: "Residential", location: "Bengaluru", img: "https://cdn.decorilla.com/online-decorating/wp-content/uploads/2025/06/living-room-by-top-interior-design-website-Decorilla-designer-Catherine-W.--1024x682.jpg?width=900" },
  { title: "Contemporary Bedroom", category: "Residential", location: "Mumbai", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop" },
  { title: "Cozy Dining Nook", category: "Residential", location: "Jaipur", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop" },
  { title: "Skyline Corporate Office", category: "Commercial", location: "Mumbai", img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop" },
  { title: "Orion Retail Plaza", category: "Commercial", location: "Chandigarh", img: "https://d2w46d36moy248.cloudfront.net/static/assets/images/frame_3.jpg" },
  { title: "Vertex IT Park", category: "Commercial", location: "Hyderabad", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop" },
  { title: "CityCare Multispecialty Hospital", category: "Hospital", location: "Delhi", img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop" },
  { title: "Lotus Children's Hospital", category: "Hospital", location: "Pune", img: "https://content.jdmagicbox.com/comp/amravati/g9/9999px721.x721.220408203729.h5g9/catalogue/-o396jv2d5h.jpg" },
  { title: "Modular Kitchen", category: "Kitchen & Living", location: "Hyderabad", img: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800&auto=format&fit=crop" },
  { title: "Living Room", category: "Kitchen & Living", location: "Hyderabad", img: "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?w=800&auto=format&fit=crop" },
  { title: "Scandinavian Apartment", category: "Residential", location: "Stockholm", img: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=800&auto=format&fit=crop" },
  { title: "Urban Square Mall", category: "Commercial", location: "Jaipur", img: "https://content3.jdmagicbox.com/comp/udaipur-rajasthan/e4/9999px294.x294.180118142802.z1e4/catalogue/urban-square-sukher-udaipur-rajasthan-malls-smz6xitmv5.jpg" },
];

function Portfolio() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <>
      <Header />
      <div className="bg-white text-gray-800 mt-24">
        <section className="bg-gray-900 text-white py-16 px-6 text-center">
          <p className="text-yellow-500 uppercase tracking-widest text-sm mb-2">
            Our Work
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold">Portfolio</h1>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            A selection of homes, offices, and healthcare spaces we've designed and built.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-14">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition ${
                  active === cat
                    ? "bg-yellow-500 border-yellow-500 text-black"
                    : "border-gray-300 text-gray-600 hover:border-yellow-500 hover:text-yellow-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <button
                key={`${p.title}-${i}`}
                onClick={() => setLightbox(p)}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 text-left"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="absolute top-4 left-4 bg-[#4b2c2c]/90 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {p.category}
                </div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-white text-lg font-semibold drop-shadow-md">{p.title}</p>
                  <p className="text-gray-200 text-xs">{p.location}</p>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-14">No projects in this category yet.</p>
          )}
        </section>

        {lightbox && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/70" onClick={() => setLightbox(null)} />
            <div className="relative max-w-3xl w-full bg-white rounded-lg overflow-hidden shadow-2xl z-10">
              <div className="flex items-center justify-between p-3 border-b">
                <div className="text-sm font-medium">{lightbox.title} — {lightbox.location}</div>
                <button
                  onClick={() => setLightbox(null)}
                  aria-label="Close"
                  className="p-2 rounded hover:bg-gray-100"
                >
                  ✕
                </button>
              </div>
              <img src={lightbox.img} alt={lightbox.title} className="w-full max-h-[70vh] object-cover" />
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Portfolio;
