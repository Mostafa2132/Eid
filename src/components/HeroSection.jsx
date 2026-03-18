"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef(null);
  const textContainerRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const btnRef = useRef(null);
  const decorationsRef = useRef(null);
  const topGlowRef = useRef(null);
  const bottomGlowRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Master timeline with more dramatic intro
      const introTl = gsap.timeline({ 
        defaults: { ease: "none" },
        onStart: () => {
          gsap.set("body", { overflow: "hidden" });
        },
        onComplete: () => {
          gsap.set("body", { overflow: "auto" });
        }
      });

      // Background shift effect
      introTl.fromTo(bgRef.current,
        { opacity: 0.3 },
        { opacity: 1, duration: 2.5, ease: "power2.inOut" },
        0
      );

      // Top glow explosion
      introTl.fromTo(topGlowRef.current,
        { scale: 0, opacity: 0, y: -200, filter: "blur(50px)" },
        { scale: 1.3, opacity: 0.9, y: 0, filter: "blur(80px)", duration: 3, ease: "power1.out" },
        0
      );

      // Bottom glow slide in
      introTl.fromTo(bottomGlowRef.current,
        { scale: 0, opacity: 0, x: 200, y: 200 },
        { scale: 1, opacity: 0.7, x: 0, y: 0, duration: 2.8, ease: "power1.out" },
        0.2
      );

      // Subtitle with blur entrance
      introTl.fromTo(subtitleRef.current,
        { y: -100, opacity: 0, filter: "blur(30px)", scale: 0.5, rotationX: 90 },
        { y: 0, opacity: 1, filter: "blur(0px)", scale: 1, rotationX: 0, duration: 1.6, ease: "back.out(1.8)" },
        0.4
      );

      // Title 1 - Massive 3D entrance
      introTl.fromTo(title1Ref.current,
        { 
          y: 300, 
          opacity: 0, 
          scale: 0, 
          rotationX: 180, 
          rotationY: 90,
          rotationZ: 45,
          transformPerspective: 1000,
          filter: "blur(50px)"
        },
        { 
          y: 0, 
          opacity: 1, 
          scale: 1, 
          rotationX: 0, 
          rotationY: 0,
          rotationZ: 0,
          filter: "blur(0px)",
          duration: 2, 
          ease: "elastic.out(1.2, 0.5)" 
        },
        0.6
      );

      // Title 2 - Slide and flip
      introTl.fromTo(title2Ref.current,
        { 
          x: -200, 
          opacity: 0, 
          filter: "blur(40px)", 
          rotationY: -90,
          skewX: 20,
          scale: 0.5
        },
        { 
          x: 0, 
          opacity: 1, 
          filter: "blur(0px)", 
          rotationY: 0,
          skewX: 0,
          scale: 1,
          duration: 1.8, 
          ease: "expo.out" 
        },
        0.9
      );

      // Text container fade and scale
      introTl.fromTo(textContainerRef.current,
        { y: 100, opacity: 0, filter: "blur(20px)", scale: 0.8 },
        { y: 0, opacity: 1, filter: "blur(0px)", scale: 1, duration: 1.4, ease: "power3.out" },
        1.2
      );

      // Button with glow pulse
      introTl.fromTo(btnRef.current,
        { 
          y: 150, 
          opacity: 0, 
          filter: "blur(20px)", 
          scale: 0.5,
          boxShadow: "0 0 0px rgba(6,182,212,0)"
        },
        { 
          y: 0, 
          opacity: 1, 
          filter: "blur(0px)", 
          scale: 1,
          boxShadow: "0 0 80px rgba(6,182,212,0.8)",
          duration: 1.4, 
          ease: "back.out(1.5)"
        },
        1.3
      );

      // Decorations burst
      const balloons = decorationsRef.current?.querySelectorAll("path") || [];
      introTl.fromTo(balloons,
        { scale: 0, opacity: 0, y: 100, rotation: 360 },
        { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 1.6, stagger: 0.12, ease: "back.out(2)" },
        0.8
      );

      // Post-intro floating animations
      if (balloons.length > 0) {
        gsap.to(balloons, {
          y: "random(-60, 60)",
          x: "random(-40, 40)",
          rotation: "random(-25, 25)",
          duration: "random(5, 8)",
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          stagger: { each: 0.25, from: "random" },
          delay: 3
        });
      }

      // Title continuous float with parallax
      gsap.to([title1Ref.current, title2Ref.current], {
        y: "random(-30, 30)",
        duration: "random(4, 8)",
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.3, from: "start" },
        delay: 3
      });

      // Glow pulsing effect
      gsap.to([topGlowRef.current, bottomGlowRef.current], {
        opacity: (i) => i === 0 ? "random(0.5, 1)" : "random(0.3, 0.8)",
        scale: "random(0.8, 1.4)",
        duration: "random(3, 6)",
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: { each: 0.5 },
        delay: 3
      });

      // Scroll animations - aggressive parallax
      gsap.to(".hero-content-group", {
        y: -500,
        opacity: 0,
        scale: 0.7,
        filter: "blur(15px)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
          onUpdate: (self) => {
            gsap.to(decorationsRef.current, {
              filter: `blur(${self.getVelocity() / 300}px)`,
              overwrite: "auto"
            });
          }
        }
      });

      gsap.to(decorationsRef.current, {
        y: -700,
        x: 200,
        rotation: 60,
        scale: 1.4,
        filter: "blur(20px)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Glow scroll effects
      gsap.to(topGlowRef.current, {
        y: -400,
        opacity: 0,
        scale: 0.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative min-h-[115vh] flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, var(--bg-top) 0%, var(--bg-bottom) 100%)",
      }}
    >
      {/* Background overlay for depth */}
      <div 
        ref={bgRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.05), transparent 70%)"
        }}
      />

      {/* Top Glow - Massive */}
      <div 
        ref={topGlowRef}
        className="absolute w-[120vw] h-[120vw] max-w-[1200px] max-h-[1200px] rounded-full blur-[150px] pointer-events-none mix-blend-screen top-[-40%] left-1/2 -translate-x-1/2"
        style={{ 
          background: "radial-gradient(circle, var(--vibrant-cyan) 0%, var(--vibrant-cyan)/20 40%, transparent 70%)",
          boxShadow: "0 0 150px 80px rgba(6, 182, 212, 0.4)"
        }}
      />

      {/* Bottom Glow - Secondary */}
      <div 
        ref={bottomGlowRef}
        className="absolute w-[90vw] h-[90vw] max-w-[900px] max-h-[900px] rounded-full blur-[140px] pointer-events-none mix-blend-screen bottom-[-20%] right-[-10%]"
        style={{ 
          background: "radial-gradient(circle, var(--vibrant-pink) 0%, var(--vibrant-pink)/15 50%, transparent 70%)",
          boxShadow: "0 0 120px 60px rgba(244, 63, 94, 0.3)"
        }}
      />

      {/* Decorations with aggressive movements */}
      <div ref={decorationsRef} className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-50">
        <svg viewBox="0 0 200 200" width="min(100vw, 800px)" height="min(100vw, 800px)">
          <ellipse cx="40" cy="70" rx="18" ry="28" fill="none" stroke="var(--vibrant-cyan)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 40 98 L 40 150" fill="none" stroke="var(--vibrant-cyan)" strokeWidth="1.5" strokeDasharray="3 3" />
          
          <ellipse cx="160" cy="60" rx="20" ry="32" fill="none" stroke="var(--vibrant-pink)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 160 92 L 160 155" fill="none" stroke="var(--vibrant-pink)" strokeWidth="1.5" strokeDasharray="3 3" />
          
          <ellipse cx="100" cy="75" rx="16" ry="30" fill="none" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 100 105 L 100 160" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="hero-content-group relative z-30 text-center w-full px-4 max-w-6xl mx-auto flex flex-col items-center justify-center">
        
        {/* Subtitle */}
        <div ref={subtitleRef} className="mb-8 md:mb-12 px-8 py-3 rounded-full border-2 border-white/20 bg-white/8 backdrop-blur-xl shadow-[0_0_40px_rgba(6,182,212,0.5)]">
          <p className="text-gradient-gold text-2xl md:text-3xl font-ruqaa tracking-widest font-bold uppercase">
            ✦ تقبل الله صيامكم وقيامكم ✦
          </p>
        </div>

        {/* Title */}
        <h1 
          className="text-[clamp(5rem,16vw,14rem)] font-black flex flex-col items-center justify-center leading-[1]"
          style={{ fontFamily: "'Aref Ruqaa', serif" }}
        >
          <div ref={title1Ref} className="overflow-hidden w-full">
            <span 
              className="block text-[var(--dark-text)]" 
              style={{ 
                textShadow: "0 0 60px rgba(6, 182, 212, 0.5), 0 0 30px rgba(244, 63, 94, 0.3), 0 30px 50px rgba(0,0,0,0.8)"
              }}
            >
              عيد الفطر
            </span>
          </div>
          <div ref={title2Ref} className="overflow-hidden w-full relative -mt-6 md:-mt-12">
            <span 
              className="block text-gradient-primary"
              style={{
                textShadow: "0 0 60px rgba(244, 63, 94, 0.6), 0 0 25px rgba(6, 182, 212, 0.4), 0 25px 40px rgba(0,0,0,0.7)"
              }}
            >
              المبارك
            </span>
          </div>
        </h1>

        {/* Text Container */}
        <div ref={textContainerRef} className="mt-12 md:mt-16 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[var(--vibrant-cyan)]/40 via-[var(--vibrant-pink)]/40 to-[var(--gold)]/40 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-white/10 backdrop-blur-2xl border-2 border-white/20 p-10 md:p-12 rounded-3xl max-w-3xl w-full shadow-2xl transition-all duration-500 group-hover:bg-white/15 group-hover:border-white/30 group-hover:shadow-[0_20px_120px_rgba(6,182,212,0.6)]">
            <p className="text-[var(--dark-text)] text-2xl md:text-3xl opacity-98 font-bold leading-relaxed text-center drop-shadow-lg">
              فرحة الإفطار 🌙 والعيدية 💵 ولمة العائلة 👨‍👩‍👧‍👦 والبالونات 🎈
            </p>
          </div>
        </div>

        {/* Button */}
        <div ref={btnRef} className="mt-14 md:mt-18">
          <a href="#greeting" className="relative group inline-flex items-center justify-center gap-3 px-14 py-6 rounded-full overflow-hidden transition-all duration-300 hover:scale-115 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--vibrant-cyan)] via-[var(--vibrant-pink)] to-[var(--gold)] opacity-100 group-hover:opacity-110" />
            <div className="absolute inset-[2px] bg-[var(--bg-top)] rounded-full group-hover:bg-transparent transition-all duration-300" />
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
              background: "radial-gradient(circle, rgba(255,255,255,0.3), transparent 70%)",
              boxShadow: "inset 0 0 40px rgba(255,255,255,0.2)"
            }} />
            
            <span className="relative z-10 text-2xl md:text-3xl text-white font-ruqaa tracking-widest font-bold drop-shadow-md">
              ابدأ الفرحة
            </span>
            <span className="relative z-10 text-xl text-white group-hover:translate-x-2 transition-transform duration-300 drop-shadow-md">
              →
            </span>
          </a>
        </div>

      </div>
      
      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-[var(--bg-bottom)] via-[var(--bg-bottom)]/40 to-transparent z-40 pointer-events-none" />
    </section>
  );
}