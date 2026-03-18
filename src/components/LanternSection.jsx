"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Lantern = ({ color, delay, size = 1, index }) => {
  const elRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    gsap.to(elRef.current, {
      rotation: index % 2 === 0 ? 10 : -10,
      duration: 3 + Math.random() * 1.5,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      delay,
      transformOrigin: "top center",
    });

    gsap.to(glowRef.current, {
      opacity: 0.6,
      scale: 1.15,
      duration: 2 + Math.random() * 0.5,
      yoyo: true,
      repeat: -1,
      ease: "power1.inOut",
      delay: delay + 0.3,
    });
  }, [delay, index]);

  const w = 70 * size;
  const h = 150 * size;

  return (
    <div ref={elRef} className="inline-block relative" style={{ transformOrigin: "top center" }}>
      <div 
        ref={glowRef}
        className="absolute top-[50%] left-1/2 -translate-x-1/2 w-24 h-24 rounded-full pointer-events-none opacity-30 mix-blend-screen"
        style={{
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: "blur(12px)"
        }}
      />

      <svg width={w} height={h} viewBox="0 0 70 150" xmlns="http://www.w3.org/2000/svg" className="relative z-10 drop-shadow-lg">
        {/* String */}
        <line x1="35" y1="0" x2="35" y2="30" stroke="url(#chainGrad)" strokeWidth="2.5" />
        
        {/* Top */}
        <path d="M35 30 L48 45 L52 53 L18 53 L22 45 Z" fill="url(#goldGrad)" />
        
        {/* Body */}
        <path d="M18 53 L52 53 L57 95 L13 95 Z" fill={color} opacity="0.7" stroke="url(#goldGrad)" strokeWidth="1.5" />
        <path d="M22 58 L48 58 L52 90 L18 90 Z" fill={`${color}60`} opacity="0.8" />
        
        {/* Bottom */}
        <path d="M13 95 L57 95 L50 110 L20 110 Z" fill="url(#goldGrad)" />
        <path d="M20 110 L50 110 L35 125 Z" fill="url(#goldGrad)" />
        
        {/* Tassel */}
        <line x1="35" y1="125" x2="35" y2="145" stroke={color} strokeWidth="1.5" strokeDasharray="2 2" />
        <circle cx="35" cy="145" r="2.5" fill={color} />

        <defs>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="70" y2="120">
            <stop stopColor="#D4AF37" />
            <stop offset="0.5" stopColor="#FDE047" />
            <stop offset="1" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="chainGrad" x1="35" y1="0" x2="35" y2="30">
            <stop stopColor="rgba(212, 175, 55, 0)" />
            <stop offset="1" stopColor="#D4AF37" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

const lanternsData = [
  { color: "#FFB800", delay: 0.05, size: 1.1 },
  { color: "#06B6D4", delay: 0.3, size: 0.85 },
  { color: "#EC4899", delay: 0.55, size: 1.2 },
  { color: "#8B5CF6", delay: 0.15, size: 0.95 },
  { color: "#FFB800", delay: 0.4, size: 1.15 },
  { color: "#06B6D4", delay: 0.7, size: 0.8 },
];

export default function LanternSection() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".lantern-wrapper",
        { y: -250, opacity: 0, rotationX: 30 },
        {
          y: 0, opacity: 1, rotationX: 0, duration: 1.6, stagger: 0.15, ease: "back.out(1.2)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
        }
      );

      gsap.fromTo(textRef.current,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%" }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lanterns"
      ref={sectionRef}
      className="py-16 md:py-24 relative overflow-hidden pattern-bg min-h-[50vh] flex flex-col items-center justify-center z-20" 
    >
      {/* Particles - Simplified */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className="absolute rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: "0%",
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              background: ["#FFB800", "#06B6D4", "#EC4899"][Math.floor(Math.random() * 3)],
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>

      <div className="section-container relative z-10 w-full flex flex-col items-center">
        
        {/* Text Area */}
        <div ref={textRef} className="text-center mb-12 relative z-30">
          <h2 className="text-4xl md:text-6xl font-ruqaa text-gradient-gold mb-2 leading-tight">
            أنوار العيد
          </h2>
          <p className="text-[var(--dark-text)] opacity-70 text-lg md:text-xl font-bold tracking-widest mt-2 uppercase">
            تضيء قلوبنا بالفرح والبهجة
          </p>
        </div>

        {/* Lanterns */}
        <div className="relative w-full text-center mt-6">
          <div
            className="absolute top-0 left-0 w-full h-0.5 opacity-30 shadow-[0_0_10px_rgba(212,175,55,0.6)]"
            style={{
              background: "linear-gradient(90deg, transparent, var(--gold), var(--gold), transparent)",
            }}
          />

          <div className="flex justify-center gap-1 sm:gap-4 md:gap-10 flex-wrap md:flex-nowrap items-start w-full relative -top-0.5">
            {lanternsData.map((obj, i) => (
              <div key={i} className="lantern-wrapper opacity-0 flex flex-col items-center">
                <Lantern color={obj.color} delay={obj.delay} size={obj.size} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-100px); opacity: 0.8; }
        }
      `}</style>
    </section>
  );
}