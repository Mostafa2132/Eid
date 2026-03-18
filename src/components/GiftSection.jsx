"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const gifts = [
  {
    emoji: "💵",
    title: "العيدية",
    desc: "فرحة الصغار والكبار، ورسم البسمة في يوم الجائزة.",
    color: "#FFB800",
  },
  {
    emoji: "🍪",
    title: "كحك العيد",
    desc: "لذّة التجمعات العائلية وكرم الضيافة العربية الأصيلة.",
    color: "#EC4899",
  },
  {
    emoji: "🕌",
    title: "صلاة العيد",
    desc: "تكبيرات تملأ الآفاق فرحاً، وتجمعنا على طاعة الله.",
    color: "#8B5CF6",
  },
  {
    emoji: "🎈",
    title: "زينة وبالونات",
    desc: "ألوان تبهج القلوب، وشوارع تتزين لاستقبال الفطر المبارك.",
    color: "#06B6D4",
  },
  {
    emoji: "🤝",
    title: "صلة الرحم",
    desc: "زيارة الأهل وتصفية القلوب بعد شهر رمضان المبارك.",
    color: "#3B82F6",
  },
  {
    emoji: "✨",
    title: "لبس العيد",
    desc: "التأنق والإشراق في أبهى حلة يوم الجائزة الأكبر.",
    color: "#F472B6",
  },
];

export default function GiftSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, 
        { y: 80, opacity: 0, scale: 0.9 }, 
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: "back.out(1.1)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
        }
      );

      gsap.fromTo(".gift-card", 
        { z: -80, rotationY: 15, opacity: 0, y: 40 }, 
        { z: 0, rotationY: 0, opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gifts"
      ref={sectionRef}
      className="py-24 md:py-32 relative pattern-bg"
      style={{
        background: "linear-gradient(180deg, var(--bg-top) 0%, var(--bg-bottom) 100%)",
      }}
    >
      <div className="section-container relative z-10">
        
        {/* Title */}
        <div ref={titleRef} className="text-center mb-24 opacity-0 flex flex-col items-center justify-center gap-4">
          <h2 className="text-4xl md:text-6xl font-ruqaa text-gradient-gold mb-2">
            مباهج عيد الفطر
          </h2>
          <p className="text-[var(--dark-text)] opacity-70 text-lg md:text-2xl font-bold tracking-widest uppercase mt-2">
            كحك وعيدية وفرحة ما بتكمل إلا بيكم
          </p>
        </div>

        {/* Gifts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 px-4 md:px-8">
          {gifts.map((gift, i) => (
            <div
              key={i}
              className="gift-card relative group cursor-pointer opacity-0"
            >
              <div 
                className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[40px]"
                style={{ backgroundColor: gift.color }}
              />
              <div 
                className="relative h-full p-10 flex flex-col items-center text-center transition-all duration-500 transform group-hover:-translate-y-4 rounded-[24px]"
                style={{ 
                  border: `1px solid ${gift.color}30`, 
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)"
                }}
              >
                <div className="text-6xl md:text-7xl mb-6 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {gift.emoji}
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold mb-4 font-ruqaa transition-colors duration-300" style={{ color: gift.color }}>
                  {gift.title}
                </h3>
                
                <p className="text-[var(--dark-text)] opacity-85 text-base md:text-lg leading-relaxed font-bold">
                  {gift.desc}
                </p>
                
                <div 
                  className="mt-8 w-8 h-1 mx-auto rounded-full transition-all duration-500 group-hover:w-full opacity-40 group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, transparent, ${gift.color}, transparent)` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-32 text-center text-[var(--vibrant-pink)] text-2xl md:text-4xl font-ruqaa opacity-50 leading-relaxed font-bold max-w-4xl mx-auto">
          &quot;ولِتُكملوا العِدَّةَ ولِتُكَبِّرُوا اللَّهَ&quot;
        </div>

      </div>
    </section>
  );
}