"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaHeart, FaShareAlt } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const greetings = [
  {
    from: "عيد الفطر المبارك",
    text: "كل عام وأنتم بخير، تقبّل الله صيامكم وصالح أعمالكم.",
    emoji: "🌙",
    color: "#06B6D4",
  },
  {
    from: "فرحة الإفطار",
    text: "بعد شهر الصوم والعبادة، هنيئاً لكم فرحة الفطر وجمع الأحباب.",
    emoji: "🕌",
    color: "#F43F5E",
  },
  {
    from: "بهجة العيد",
    text: "أدام الله أعيادكم دهوراً وألبسكم من تقواه نوراً.",
    emoji: "🎈",
    color: "#EAB308",
  },
];

function GreetingCard({ greeting, index }) {
  const cardRef = useRef(null);
  const emojiRef = useRef(null);

  useEffect(() => {
    // Hover effects فقط - بدون floating
    cardRef.current?.addEventListener("mouseenter", () => {
      gsap.to(cardRef.current, {
        scale: 1.05,
        boxShadow: `0 0 50px ${greeting.color}40`,
        duration: 0.3,
        ease: "power2.out"
      });

      gsap.to(emojiRef.current, {
        scale: 1.1,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    cardRef.current?.addEventListener("mouseleave", () => {
      gsap.to(cardRef.current, {
        scale: 1,
        boxShadow: `0 10px 40px rgba(0,0,0,0.3)`,
        duration: 0.3,
        ease: "power2.out"
      });

      gsap.to(emojiRef.current, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
    });
  }, [greeting.color]);

  return (
    <div 
      ref={cardRef}
      className="greeting-card relative group cursor-pointer overflow-hidden rounded-[28px] transition-all duration-300"
      style={{ 
        border: `1.5px solid ${greeting.color}40`,
        background: `linear-gradient(135deg, ${greeting.color}15, ${greeting.color}05)`,
        backdropFilter: "blur(20px)",
        boxShadow: `0 10px 40px rgba(0,0,0,0.3)`
      }}
    >
      {/* Animated glow background */}
      <div 
        className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[50px] z-0"
        style={{ 
          backgroundColor: greeting.color,
          filter: "blur(50px)"
        }}
      />

      {/* Card Content */}
      <div 
        className="relative h-full p-10 md:p-12 flex flex-col items-center text-center rounded-[28px] z-10"
        style={{ 
          background: `linear-gradient(135deg, ${greeting.color}20, ${greeting.color}08)`,
          backdropFilter: "blur(20px)"
        }}
      >
        {/* Emoji */}
        <div 
          ref={emojiRef}
          className="text-7xl md:text-8xl mb-8 drop-shadow-2xl transition-transform duration-300"
        >
          {greeting.emoji}
        </div>
        
        {/* Title */}
        <h3 
          className="text-3xl font-bold mb-6 font-ruqaa transition-all duration-300 group-hover:drop-shadow-[0_0_20px]"
          style={{ 
            color: greeting.color,
            textShadow: `0 0 20px ${greeting.color}40`
          }}>
          {greeting.from}
        </h3>
        
        {/* Description */}
        <p className="text-[var(--dark-text)] opacity-90 text-lg leading-relaxed font-bold group-hover:text-white transition-colors duration-300 mb-8 flex-grow">
          {greeting.text}
        </p>
        
        {/* Bottom decoration line */}
        <div 
          className="w-10 h-1.5 mx-auto rounded-full transition-all duration-300 group-hover:w-full opacity-50 group-hover:opacity-100 shadow-lg"
          style={{ 
            background: `linear-gradient(90deg, transparent, ${greeting.color}, transparent)`,
            boxShadow: `0 0 20px ${greeting.color}`
          }}
        />

        {/* Buttons */}
        <div className="flex justify-center gap-4 w-full mt-8">
          <button 
            className="flex-1 flex items-center justify-center gap-2 text-white px-4 py-3 rounded-xl border transition-all duration-300 font-bold hover:brightness-120 active:scale-95"
            style={{ 
              borderColor: `${greeting.color}60`,
              background: `${greeting.color}25`
            }}>
            <FaHeart className="text-lg" style={{ color: greeting.color }} /> 
            <span className="hidden sm:inline">إعجاب</span>
          </button>
          <button 
            className="flex-1 flex items-center justify-center gap-2 text-white px-4 py-3 rounded-xl border transition-all duration-300 font-bold hover:brightness-120 active:scale-95"
            style={{ 
              borderColor: `${greeting.color}60`,
              background: `${greeting.color}25`
            }}>
            <FaShareAlt className="text-lg" style={{ color: greeting.color }} /> 
            <span className="hidden sm:inline">مشاركة</span>
          </button>
        </div>

        {/* Hover glow effect */}
        <div 
          className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${greeting.color}20, transparent 70%)`,
            boxShadow: `inset 0 0 40px ${greeting.color}10`
          }}
        />
      </div>
    </div>
  );
}

export default function EidGreeting() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animations - محترفة وقوية
      gsap.fromTo(".greeting-title", 
        { 
          y: -60, 
          opacity: 0, 
          scale: 0.8,
          rotationX: 45
        }, 
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          rotationX: 0,
          duration: 1, 
          ease: "back.out(1.3)", 
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
        }
      );
      
      // Cards - 3D entrance مع تأخير
      const cards = cardsRef.current?.children || [];
      if (cards.length > 0) {
        gsap.fromTo(cards, 
          { 
            y: 120, 
            opacity: 0, 
            rotationY: 60,
            rotationX: 20,
            scale: 0.8,
            filter: "blur(20px)"
          }, 
          { 
            y: 0, 
            opacity: 1, 
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2, 
            ease: "back.out(1.2)", 
            stagger: 0.18,
            scrollTrigger: { trigger: cardsRef.current, start: "top 75%" }
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="greeting"
      ref={sectionRef}
      className="py-20 md:py-32 relative pattern-bg"
      style={{
        background: "linear-gradient(180deg, var(--bg-top) 0%, var(--bg-bottom) 100%)",
      }}
    >
      <div className="section-container relative z-10 w-full flex flex-col items-center">
        
        <div className="text-center mb-20 w-full flex flex-col items-center justify-center gap-3">
          <h2 className="greeting-title text-4xl md:text-6xl font-ruqaa text-gradient-gold mb-2 leading-tight py-2">
            تهاني عيد الفطر
          </h2>
          <div className="greeting-title w-24 h-0.5 rounded-full bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-50" />
          <p className="greeting-title text-[var(--dark-text)] opacity-70 text-lg md:text-xl font-bold tracking-widest uppercase">
            أبلغ الكلمات لتهنئة الأهل والأحباب
          </p>
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-8">
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            {greetings.map((g, i) => (
              <GreetingCard key={i} greeting={g} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}