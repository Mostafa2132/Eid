"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaCameraRetro, FaPlay, FaTimes } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const mediaItems = [
  {
    type: "video",
    src: "https://www.youtube.com/embed/FSH8o568agY",
    thumb: "https://img.youtube.com/vi/FSH8o568agY/maxresdefault.jpg",
    title: "تكبيرات العيد الجميلة",
    category: "روحانيات",
  },
  {
    type: "video",
    src: "https://www.youtube.com/embed/u4sxY0vDePs",
    thumb: "https://img.youtube.com/vi/u4sxY0vDePs/maxresdefault.jpg",
    title: "أغنية العيد",
    category: "احتفال",
  },
  {
    type: "video",
    src: "https://www.youtube.com/embed/I-wesz-cPa4",
    thumb: "https://img.youtube.com/vi/I-wesz-cPa4/maxresdefault.jpg",
    title: "فرحة العيد في الشوارع",
    category: "احتفال",
  },
  {
    type: "video",
    src: "https://www.youtube.com/embed/oRrCRTgg8eM",
    thumb: "https://img.youtube.com/vi/oRrCRTgg8eM/maxresdefault.jpg",
    title: "أغنية للأطفال",
    category: "موسيقى",
  },
  {
    type: "video",
    src: "https://www.youtube.com/embed/u4sxY0vDePs",
    thumb: "https://img.youtube.com/vi/u4sxY0vDePs/maxresdefault.jpg",
    title: "تكبيرات الليل",
    category: "روحانيات",
  },
  {
    type: "video",
    src: "https://www.youtube.com/embed/I-wesz-cPa4",
    thumb: "https://img.youtube.com/vi/I-wesz-cPa4/maxresdefault.jpg",
    title: "موسيقى بهيجة",
    category: "موسيقى",
  },
];

const categories = ["الكل", "روحانيات", "احتفال", "موسيقى"];

export default function GallerySection() {
  const [activeModal, setActiveModal] = useState(null);
  const [activeCategory, setActiveCategory] = useState("الكل");
  const sectionRef = useRef(null);
  const title1Ref = useRef(null);

  const filtered =
    activeCategory === "الكل"
      ? mediaItems
      : mediaItems.filter((m) => m.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" }
      });

      tl.fromTo(title1Ref.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.1)" }
      )
      .fromTo(".gallery-item", 
        { scale: 0.8, opacity: 0, y: 30 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" },
        "-=0.3"
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo(".gallery-item", 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" }
    );
  }, [activeCategory]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-16 md:py-24 relative pattern-bg"
      style={{
        background: "linear-gradient(180deg, var(--bg-bottom) 0%, var(--bg-top) 100%)",
      }}
    >
      <div className="section-container relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 relative flex flex-col items-center justify-center gap-3">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-12 h-0.5 bg-[var(--gold)]/20"></span>
            <FaCameraRetro className="text-3xl md:text-4xl text-[var(--gold)]" />
            <span className="w-12 h-0.5 bg-[var(--gold)]/20"></span>
          </div>
          
          <h2 ref={title1Ref} className="text-4xl md:text-6xl font-ruqaa mb-2 leading-[1.3] py-2 text-gradient-gold">
            ألبوم الذكريات
          </h2>
          <p className="text-[var(--dark-text)] opacity-70 text-lg md:text-xl font-bold tracking-widest mt-2 uppercase">
            لحظات لا تُنسى من بهجة العيد
          </p>
        </div>  
        
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12" dir="ltr">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 md:px-10 md:py-4 rounded-full font-bold font-ruqaa transition-all duration-300 border ${
                activeCategory === cat
                  ? "bg-[var(--vibrant-pink)] text-white border-[var(--vibrant-pink)] shadow-lg scale-105"
                  : "bg-white/5 text-[var(--dark-text)] border-white/15 hover:border-white/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filtered.map((item, i) => (
            <div
              key={i}
              className="gallery-item group relative cursor-pointer rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-3 opacity-0"
              onClick={() => setActiveModal(item)}
              style={{ 
                background: "rgba(255, 255, 255, 0.04)", 
                border: "1px solid rgba(255, 255, 255, 0.08)",
                backdropFilter: "blur(10px)"
              }}
            >
              <div className="aspect-video relative overflow-hidden bg-black/70">
                <img
                  src={item.thumb}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { 
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'%3E%3Crect fill='%23000' width='320' height='180'/%3E%3Ctext x='50%' y='50%' font-size='20' fill='white' text-anchor='middle' dominant-baseline='middle'%3Eفيديو%3C/text%3E%3C/svg%3E";
                  }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <FaPlay className="text-5xl text-white opacity-70 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500" />
                </div>

                <span className="absolute top-3 right-3 bg-[var(--vibrant-cyan)]/80 backdrop-blur-md text-white text-xs md:text-sm font-bold font-ruqaa px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-xl md:text-2xl text-[var(--dark-text)] font-ruqaa group-hover:text-[var(--gold)] transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-[var(--vibrant-pink)]/40 bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 left-4 z-10 p-3 rounded-full bg-black/70 text-white hover:bg-[var(--vibrant-pink)] transition-all duration-300"
            >
              <FaTimes className="text-xl" />
            </button>
            <div className="aspect-video bg-black rounded-t-2xl overflow-hidden">
              <iframe
                src={activeModal.src}
                title={activeModal.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-6 bg-black text-center">
              <h3 className="font-bold text-2xl md:text-3xl text-gradient-gold font-ruqaa">
                {activeModal.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}