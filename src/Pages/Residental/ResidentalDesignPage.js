import React, { useState, useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";


export default function ResidentialDesignPage({ projects = null }) {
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
    window.location.href = `mailto:${siteConfig.email}?subject=Residential Design Enquiry&body=${body}`;
  };

  const sampleProjects = [
    {
      id: 1,
      title: "Modern Family Living",
      location: "Bengaluru, India",
      img: "https://buildingpractice.biz/wp-content/uploads/2024/06/Residential-Building-Design-Company-in-Nigeria-1024x576.jpg",
      description: "Open-plan living room with layered lighting, warm textures, and a calming neutral palette.",
    },
    {
      id: 2,
      title: "Scandinavian Apartment",
      location: "Stockholm, Sweden",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6m4QvTKTI_rE4HuTnwwbm8giW9HeHjfiOVg&s",
      description: "Minimal lines, natural wood tones and cozy textiles for a relaxed, functional home.",
    },
    {
      id: 3,
      title: "Contemporary Bedroom",
      location: "Mumbai, India",
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=3",
      description: "A restful sanctuary with layered fabrics and a statement headboard.",
    },
    {
      id: 4,
      title: "Cozy Dining Nook",
      location: "Jaipur, India",
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=4",
      description: "Intimate dining with textured walls and a dramatic pendant light.",
    },
  ];

  const list = projects && projects.length ? projects : sampleProjects;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  function openLightbox(index) {
    setActiveIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden"; // prevent background scroll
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
    <Header/>
    <div className="min-h-screen bg-gray-50 text-gray-900 mt-20">
      {/* HERO */}
      <header className="relative bg-[url('https://buildingpractice.biz/wp-content/uploads/2024/06/Residential-Building-Design-Company-in-Nigeria-1024x576.jpg')] bg-cover bg-center">
        <div className="backdrop-brightness-75">
          <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Residential Interiors</h1>
              <p className="mt-4 text-lg sm:text-xl opacity-90">
                Thoughtful, livable design that balances function with timeless beauty — tailored for modern homes.
              </p>
              <div className="mt-8 flex gap-4">
                <a href="#projects" className="inline-block bg-white text-gray-900 px-5 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition">View Projects</a>
                <a href="#contact" className="inline-block border border-white text-white px-5 py-3 rounded-md font-medium hover:bg-white/10 transition">Contact Us</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* INTRO + USP */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold">Designing homes that feel like you</h2>
          <p className="mt-3 text-gray-600">We create layered interiors that prioritize comfort, light, and individuality. Our process is collaborative — from concept to execution.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-gray-100 grid place-items-center font-semibold">01</div>
              <div>
                <h4 className="font-medium">Consultation</h4>
                <p className="text-sm text-gray-500">We start by understanding how you live and what matters most.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-gray-100 grid place-items-center font-semibold">02</div>
              <div>
                <h4 className="font-medium">Concept & Layout</h4>
                <p className="text-sm text-gray-500">Space planning, materials, and a curated palette built to last.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-gray-100 grid place-items-center font-semibold">03</div>
              <div>
                <h4 className="font-medium">Detailed Design</h4>
                <p className="text-sm text-gray-500">Furniture, lighting, and finishes with full sourcing support.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-gray-100 grid place-items-center font-semibold">04</div>
              <div>
                <h4 className="font-medium">Project Management</h4>
                <p className="text-sm text-gray-500">Coordination from contractors to delivery — we handle the details.</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Ready to start?</h3>
          <p className="mt-2 text-sm text-gray-500">Book a free discovery call and get a personalised design brief.</p>
          <a href="#contact" className="mt-4 inline-block w-full text-center bg-gray-900 text-white px-4 py-3 rounded-md font-medium">Book a Call</a>
        </aside>
      </section>

      {/* PROJECTS GALLERY */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="text-2xl font-semibold">Selected Projects</h3>
        <p className="text-gray-600 mt-2">A curated selection of recent residential work.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((p, i) => (
            <article key={p.id} className="group relative bg-white rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => openLightbox(i)}
                className="block w-full text-left focus:outline-none"
                aria-label={`Open project ${p.title}`}
              >
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                    loading="lazy"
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

      {/* LIGHTBOX */}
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
                <button onClick={prev} aria-label="Previous" className="p-2 rounded hover:bg-gray-100">◀</button>
                <button onClick={next} aria-label="Next" className="p-2 rounded hover:bg-gray-100">▶</button>
                <button onClick={closeLightbox} aria-label="Close" className="p-2 rounded hover:bg-gray-100">✕</button>
              </div>
            </div>

            <div className="p-4">
              <img src={list[activeIndex].img} alt={list[activeIndex].title} className="w-full h-96 object-cover rounded" />
              <p className="mt-3 text-gray-600">{list[activeIndex].description}</p>
            </div>
          </div>
        </div>
      )}

      {/* TESTIMONIALS + CTA */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-sm">
            <h4 className="text-lg font-semibold">What clients say</h4>
            <blockquote className="mt-4 text-gray-600">“They turned our awkward living room into the best part of our home — thoughtful, practical and beautiful.”</blockquote>
            <div className="mt-6 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop&ixlib=rb-4.0.3&s=5" alt="client" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-medium">Asha K.</div>
                <div className="text-sm text-gray-500">Homeowner, Pune</div>
              </div>
            </div>
          </div>

          <aside id="contact" className="bg-gray-900 text-white p-6 rounded-lg shadow-sm">
            <h4 className="text-lg font-semibold">Get in touch</h4>
            <p className="mt-2 text-sm text-gray-300">Share a few details and we’ll get back within 48 hours.</p>

            <form className="mt-4 grid grid-cols-1 gap-3" onSubmit={handleEnquirySubmit}>
              <input required name="name" value={enquiry.name} onChange={handleEnquiryChange} aria-label="Name" placeholder="Your name" className="px-3 py-2 rounded bg-gray-800 text-white outline-none" />
              <input name="email" value={enquiry.email} onChange={handleEnquiryChange} aria-label="Email" placeholder="Email" type="email" className="px-3 py-2 rounded bg-gray-800 text-white outline-none" />
              <input required name="phone" value={enquiry.phone} onChange={handleEnquiryChange} aria-label="Phone" placeholder="Phone" className="px-3 py-2 rounded bg-gray-800 text-white outline-none" />
              <textarea required name="message" value={enquiry.message} onChange={handleEnquiryChange} aria-label="Project details" placeholder="Tell us about your project" rows={4} className="px-3 py-2 rounded bg-gray-800 text-white outline-none" />
              <button type="submit" className="mt-2 w-full bg-white text-gray-900 px-4 py-2 rounded font-medium">Send message</button>
            </form>

            <p className="mt-4 text-xs text-gray-400">Or email us at <a href={siteConfig.mailLink} className="underline">{siteConfig.email}</a></p>
          </aside>
        </div>
      </section>
    </div>
    <Footer/>
    </>
  );
}
