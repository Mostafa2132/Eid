"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaClock } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const TARGET_DATE = new Date("2026-03-20T00:00:00");

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function TimeCard({ value, label, prev }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const glowRef = useRef(null);
  const changed = value !== prev;

  useEffect(() => {
    if (changed && textRef.current) {
      // Violent flip animation
      const flipTl = gsap.timeline();
      
      flipTl.to(textRef.current, {
        rotationX: -90,
        rotationY: 30,
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.3,
        ease: "power2.in",
        transformPerspective: 800
      });

      flipTl.fromTo(textRef.current,
        { 
          rotationX: 90,
          rotationY: -30,
          opacity: 0,
          filter: "blur(10px)",
          text: String(prev).padStart(2, "0")
        },
        { 
          rotationX: 0,
          rotationY: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.35,
          ease: "back.out(1.5)",
          transformPerspective: 800
        },
        0.15
      );

      // Glow burst effect
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          scale: 1.5,
          opacity: 0.8,
          duration: 0.2,
          ease: "power2.out"
        });

        gsap.to(glowRef.current, {
          scale: 1,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.2
        });
      }

      // Container shake
      gsap.to(containerRef.current, {
        x: "random(-8, 8)",
        y: "random(-8, 8)",
        duration: 0.15,
        repeat: 3,
        yoyo: true,
        ease: "power1.inOut"
      });
    }
  }, [value, changed, prev]);

  return (
    <div ref={containerRef} className="flex flex-col items-center gap-4 perspective-[2000px]">
      <div
        className="flex items-center justify-center w-28 h-32 sm:w-40 sm:h-44 md:w-52 md:h-64 relative overflow-hidden group rounded-2xl transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_20px_80px_rgba(6,182,212,0.6)]"
        style={{ 
          background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
          border: "2px solid rgba(6,182,212,0.3)",
          backdropFilter: "blur(20px)",
          transformStyle: "preserve-3d"
        }}
      >
        <div 
          ref={glowRef}
          className="absolute inset-0 bg-[var(--vibrant-cyan)] rounded-2xl opacity-0 blur-2xl pointer-events-none"
          style={{ mixBlendMode: "screen" }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--vibrant-cyan)]/10 via-transparent to-[var(--vibrant-pink)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
        
        <span
          ref={textRef}
          className="text-gradient-gold font-black text-6xl sm:text-7xl md:text-8xl relative z-10 font-ruqaa drop-shadow-[0_10px_30px_rgba(234,179,8,0.6)]"
          style={{ 
            textShadow: "0 0 40px rgba(6, 182, 212, 0.6), 0 15px 25px rgba(0,0,0,0.8)",
            transformStyle: "preserve-3d"
          }}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[var(--dark-text)] opacity-90 font-bold text-2xl sm:text-3xl md:text-4xl tracking-widest font-ruqaa uppercase drop-shadow-md">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft());
  const [prev, setPrev] = useState(getTimeLeft());
  const sectionRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const gridRef = useRef(null);
  const clockRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrev(time);
      setTime(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, [time]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      });

      // Clock icon spinning
      gsap.to(clockRef.current, {
        rotation: 360,
        duration: 2,
        ease: "power1.inOut"
      });

      // Titles entrance with scale
      tl.fromTo(title1Ref.current, 
        { 
          y: -80, 
          opacity: 0, 
          scale: 0.5,
          rotationX: 60,
          filter: "blur(20px)"
        }, 
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          rotationX: 0,
          filter: "blur(0px)",
          duration: 1.2, 
          ease: "elastic.out(1.2, 0.6)" 
        }
      );

      tl.fromTo(title2Ref.current, 
        { y: 50, opacity: 0, filter: "blur(15px)" }, 
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out" },
        "-=0.7"
      );

      // Cards with stagger and rotation
      const cards = gridRef.current?.children || [];
      tl.fromTo(cards, 
        { 
          y: 150, 
          opacity: 0, 
          scale: 0.6,
          rotationY: 60,
          filter: "blur(20px)"
        }, 
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          rotationY: 0,
          filter: "blur(0px)",
          duration: 1.4, 
          stagger: 0.18, 
          ease: "back.out(1.3)" 
        },
        "-=0.6"
      );

      // Continuous floating
      gsap.to(cards, {
        y: "random(-30, 30)",
        duration: "random(3, 5)",
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.2, from: "random" },
        delay: 2
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const units = [
    { value: time.days, label: "يوم", prevValue: prev.days },
    { value: time.hours, label: "ساعة", prevValue: prev.hours },
    { value: time.minutes, label: "دقيقة", prevValue: prev.minutes },
    { value: time.seconds, label: "ثانية", prevValue: prev.seconds },
  ];

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="py-28 md:py-40 relative pattern-bg min-h-[80vh] flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(to bottom, var(--bg-bottom), var(--bg-top))",
      }}
    >
      {/* Animated background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[var(--gold)]/8 rounded-full blur-[120px] pointer-events-none opacity-60 animate-pulse" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[var(--vibrant-cyan)]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10 flex flex-col items-center w-full">
        
        {/* Header with animated clock */}
        <div className="text-center mb-24 relative flex flex-col items-center justify-center gap-6">
          <div className="flex items-center justify-center gap-6 mb-4">
            <span className="w-20 h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"></span>
            <div ref={clockRef} className="text-5xl md:text-6xl text-[var(--gold)] drop-shadow-[0_0_30px_rgba(234,179,8,0.7)]">
              <FaClock />
            </div>
            <span className="w-20 h-1 bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent"></span>
          </div>
          
          <h2 ref={title1Ref} className="text-6xl md:text-8xl font-ruqaa leading-[1.2] py-2 text-gradient-primary drop-shadow-[0_0_30px_rgba(244,63,94,0.4)]">
            موعدنا مع العيد
          </h2>
          <p ref={title2Ref} className="text-[var(--dark-text)] opacity-80 text-2xl md:text-3xl font-ruqaa mt-4 tracking-wide font-bold">
            العد التنازلي لفرحة الفطر المبارك
          </p>
        </div>

        {/* Timer Cards with 3D effects */}
        <div ref={gridRef} className="flex justify-center flex-wrap gap-8 md:gap-16" dir="ltr">
          {units.map((u) => (
            <TimeCard key={u.label} value={u.value} label={u.label} prev={u.prevValue} />
          ))}
        </div>

      </div>
    </section>
  );
}