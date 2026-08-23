import React, { useState, useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";

export default function CommercialDesignPage({ projects = null }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [enquiry, setEnquiry] = useState({ name: "", email: "", phone: "", message: "" });
  const handleEnquiryChange = (e) => {
    const { name, value } = e.target;
    setEnquiry((prev) => ({ ...prev, [name]: value }));
  };
  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${enquiry.name}%0APhone: ${enquiry.phone}%0AEmail: ${enquiry.email}%0A%0AMessage:%0A${enquiry.message}`;
    window.location.href = `mailto:${siteConfig.email}?subject=Commercial Design Enquiry&body=${body}`;
  };

  const sampleProjects = [
    {
      id: 1,
      title: "Skyline Corporate Office",
      location: "Mumbai, India",
      img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
      description:
        "A sleek office design focusing on open layouts, natural lighting, and productivity-enhancing interiors.",
    },
    {
      id: 2,
      title: "Orion Retail Plaza",
      location: "Chandigarh, India",
      img: "https://d2w46d36moy248.cloudfront.net/static/assets/images/frame_3.jpg",
      description:
        "Contemporary retail spaces that merge brand identity with immersive customer experiences.",
    },
    {
      id: 3,
      title: "Vertex IT Park",
      location: "Hyderabad, India",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
      description:
        "Modern commercial complex emphasizing energy efficiency, flexible workspaces, and modern aesthetics.",
    },
    {
      id: 4,
      title: "Urban Square Mall",
      location: "Jaipur, India",
      img: "https://content3.jdmagicbox.com/comp/udaipur-rajasthan/e4/9999px294.x294.180118142802.z1e4/catalogue/urban-square-sukher-udaipur-rajasthan-malls-smz6xitmv5.jpg",
      description:
        "Dynamic commercial interiors designed for maximum footfall, comfort, and brand engagement.",
    },
  ];

  const list = projects && projects.length ? projects : sampleProjects;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  function openLightbox(index) {
    setActiveIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  }

  function next() {
    setActiveIndex((i) => (i + 1) % list.length);
  }

  function prev() {
    setActiveIndex((i) => (i - 1 + list.length) % list.length);
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 text-gray-900 mt-20">
        {/* HERO */}
        <header className="relative bg-[url('https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
          <div className="backdrop-brightness-75">
            <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
              <div className="max-w-2xl text-white">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  Commercial & Office Interior Design
                </h1>
                <p className="mt-4 text-lg sm:text-xl opacity-90">
                  Inspiring spaces that drive business, creativity, and comfort for every brand.
                </p>
                <div className="mt-8 flex gap-4">
                  <a
                    href="#projects"
                    className="inline-block bg-white text-gray-900 px-5 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition"
                  >
                    Explore Projects
                  </a>
                  <a
                    href="#contact"
                    className="inline-block border border-white text-white px-5 py-3 rounded-md font-medium hover:bg-white/10 transition"
                  >
                    Get a Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>

       
        <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold">Designing for Productivity and Presence</h2>
            <p className="mt-3 text-gray-600">
              Our commercial design expertise ensures a perfect blend of brand identity, efficiency, and modern aesthetics — optimized for user experience and brand storytelling.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {[
                { title: "Brand-Centric Spaces", desc: "Interiors that express your brand's personality and core values." },
                { title: "Smart Layouts", desc: "Maximized space utilization with ergonomic and flexible layouts." },
                { title: "Sustainability", desc: "Energy-efficient designs that reduce costs and environmental impact." },
                { title: "Experience Design", desc: "Engaging environments that enhance both employee and customer satisfaction." },
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-white rounded-lg shadow-sm">
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold">Book a Commercial Design Consultation</h3>
            <p className="mt-2 text-sm text-gray-500">
              We craft business interiors that inspire innovation, productivity, and customer engagement.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-block w-full text-center bg-gray-900 text-white px-4 py-3 rounded-md font-medium"
            >
              Schedule Now
            </a>
          </aside>
        </section>

        
        <section id="projects" className="max-w-7xl mx-auto px-6 py-14">
          <h3 className="text-2xl font-semibold">Recent Commercial Projects</h3>
          <p className="text-gray-600 mt-2">
            Innovative and functional designs transforming corporate and retail spaces across India.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {list.map((p, i) => (
              <article key={p.id} className="group relative bg-white rounded-xl overflow-hidden shadow-sm">
                <button
                  onClick={() => openLightbox(i)}
                  className="block w-full text-left focus:outline-none"
                >
                  <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-medium">{p.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{p.location}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        
        {lightboxOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/60" onClick={closeLightbox} />

            <div className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl z-10">
              <div className="flex items-center justify-between p-3 border-b">
                <div className="text-sm font-medium">{list[activeIndex].title}</div>
                <div className="flex items-center gap-2">
                  <button onClick={prev} aria-label="Previous" className="p-2 rounded hover:bg-gray-100">
                    ◀
                  </button>
                  <button onClick={next} aria-label="Next" className="p-2 rounded hover:bg-gray-100">
                    ▶
                  </button>
                  <button onClick={closeLightbox} aria-label="Close" className="p-2 rounded hover:bg-gray-100">
                    ✕
                  </button>
                </div>
              </div>

              <div className="p-4">
                <img
                  src={list[activeIndex].img}
                  alt={list[activeIndex].title}
                  className="w-full h-96 object-cover rounded"
                />
                <p className="mt-3 text-gray-600">{list[activeIndex].description}</p>
              </div>
            </div>
          </div>
        )}

        
        <section id="contact" className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold">Let's Build Your Commercial Space</h4>
              <p className="mt-3 text-gray-600">
                From offices to malls and coworking hubs, our designs balance aesthetics with business functionality.
              </p>
              <ul className="mt-6 space-y-2 text-gray-500 text-sm">
                <li>✔️ Retail & corporate interior solutions</li>
                <li>✔️ Ergonomic and flexible workspace design</li>
                <li>✔️ Turnkey commercial interior execution</li>
                <li>✔️ Branding and spatial storytelling</li>
              </ul>
            </div>

            <form
              onSubmit={handleEnquirySubmit}
              className="bg-white p-6 rounded-lg shadow-sm grid gap-3"
            >
              <input
                required
                name="name"
                value={enquiry.name}
                onChange={handleEnquiryChange}
                placeholder="Name"
                className="px-3 py-2 rounded bg-gray-100 outline-none"
              />
              <input
                name="email"
                value={enquiry.email}
                onChange={handleEnquiryChange}
                placeholder="Email"
                type="email"
                className="px-3 py-2 rounded bg-gray-100 outline-none"
              />
              <input
                required
                name="phone"
                value={enquiry.phone}
                onChange={handleEnquiryChange}
                placeholder="Phone"
                className="px-3 py-2 rounded bg-gray-100 outline-none"
              />
              <textarea
                required
                name="message"
                value={enquiry.message}
                onChange={handleEnquiryChange}
                placeholder="Describe your project"
                rows={4}
                className="px-3 py-2 rounded bg-gray-100 outline-none"
              />
              <button
                type="submit"
                className="w-full bg-gray-900 text-white px-4 py-2 rounded font-medium"
              >
                Submit
              </button>
            </form>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}