import React, { useState, useEffect } from "react";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import siteConfig from "../../config/siteConfig";



export default function HospitalDesignPage({ projects = null }) {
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
    window.location.href = `mailto:${siteConfig.email}?subject=Hospital Design Enquiry&body=${body}`;
  };
  const sampleProjects = [
    {
      id: 1,
      title: "CityCare Multispecialty Hospital",
      location: "Delhi, India",
      img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop",
      description: "A patient-centric design that promotes healing through natural light, color psychology, and spatial clarity.",
    },
    {
      id: 2,
      title: "Lotus Children's Hospital",
      location: "Pune, India",
      img: "https://content.jdmagicbox.com/comp/amravati/g9/9999px721.x721.220408203729.h5g9/catalogue/-o396jv2d5h.jpg",
      description: "Child-friendly interiors with playful color accents and calming textures for both comfort and care.",
    },
    {
      id: 3,
      title: "Healing Touch Clinic",
      location: "Bengaluru, India",
      img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=1200&auto=format&fit=crop",
      description: "Minimal, hygienic spaces emphasizing accessibility and patient privacy.",
    },
    {
      id: 4,
      title: "Medline Diagnostics Center",
      location: "Ahmedabad, India",
      img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop",
      description: "Efficient workflows designed through ergonomic layouts and sustainable materials.",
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
    <Header/>
   
    <div className="min-h-screen bg-gray-50 text-gray-900 mt-20">
      {/* HERO */}
      <header className="relative bg-[url('https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
        <div className="backdrop-brightness-75">
          <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Healthcare & Hospital Design</h1>
              <p className="mt-4 text-lg sm:text-xl opacity-90">
                Functional, safe, and human-centered environments that support recovery and enhance medical efficiency.
              </p>
              <div className="mt-8 flex gap-4">
                <a href="#projects" className="inline-block bg-white text-gray-900 px-5 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition">Explore Projects</a>
                <a href="#contact" className="inline-block border border-white text-white px-5 py-3 rounded-md font-medium hover:bg-white/10 transition">Consult Now</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold">Designing with Care and Precision</h2>
          <p className="mt-3 text-gray-600">Our healthcare design solutions prioritize hygiene, circulation, and emotional wellbeing. We collaborate with administrators and doctors to craft healing environments.</p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {[
              { title: "Evidence-based Design", desc: "Every space layout and finish is backed by research that enhances patient outcomes." },
              { title: "Sustainability", desc: "Eco-friendly materials, efficient lighting, and natural ventilation reduce operational costs." },
              { title: "Accessibility", desc: "Universal design ensures seamless movement for all users — staff, patients, and visitors." },
              { title: "Technology Integration", desc: "Smart systems that improve diagnostics, workflow, and communication." },
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-medium">{item.title}</h4>
                <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">Schedule a Design Consultation</h3>
          <p className="mt-2 text-sm text-gray-500">We help hospitals plan efficient, healing-centric interiors from concept to completion.</p>
          <a href="#contact" className="mt-4 inline-block w-full text-center bg-gray-900 text-white px-4 py-3 rounded-md font-medium">Book a Call</a>
        </aside>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="text-2xl font-semibold">Recent Hospital Projects</h3>
        <p className="text-gray-600 mt-2">Our design blends safety, empathy, and technology to enhance every medical journey.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((p, i) => (
            <article key={p.id} className="group relative bg-white rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => openLightbox(i)}
                className="block w-full text-left focus:outline-none"
              >
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500" />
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
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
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

      {/* CONTACT */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-semibold">Partner with Us</h4>
            <p className="mt-3 text-gray-600">Whether you’re expanding a clinic or building a super-specialty hospital, our team ensures every design meets safety, compliance, and comfort standards.</p>
            <ul className="mt-6 space-y-2 text-gray-500 text-sm">
              <li>✔️ NABH & JCI compliance support</li>
              <li>✔️ Ergonomic layouts for staff efficiency</li>
              <li>✔️ Patient-centric interior design</li>
              <li>✔️ Green building principles</li>
            </ul>
          </div>

          <form onSubmit={handleEnquirySubmit} className="bg-white p-6 rounded-lg shadow-sm grid gap-3">
            <input required name="name" value={enquiry.name} onChange={handleEnquiryChange} placeholder="Name" className="px-3 py-2 rounded bg-gray-100 outline-none" />
            <input name="email" value={enquiry.email} onChange={handleEnquiryChange} placeholder="Email" type="email" className="px-3 py-2 rounded bg-gray-100 outline-none" />
            <input required name="phone" value={enquiry.phone} onChange={handleEnquiryChange} placeholder="Phone" className="px-3 py-2 rounded bg-gray-100 outline-none" />
            <textarea required name="message" value={enquiry.message} onChange={handleEnquiryChange} placeholder="Tell us about your project" rows={4} className="px-3 py-2 rounded bg-gray-100 outline-none" />
            <button type="submit" className="w-full bg-gray-900 text-white px-4 py-2 rounded font-medium">Submit</button>
          </form>
        </div>
      </section>
    </div>
    <Footer/>
     </>
  );
}