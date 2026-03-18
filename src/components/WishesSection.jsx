"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaStar, FaHeart } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const wishes = [
  { text: "تقبّل الله صيامكم وقيامكم، وأتمّ بالعيد فرحتكم", author: "تهنئة خالصة" },
  { text: "عيد فطر مبارك، أعاده الله علينا وعليكم باليمن والبركات", author: "للصائمين" },
  { text: "العيد ما يكمل إلا بشوفتكم والكحك ما يحلى إلا بجمعتكم", author: "للأحباء" },
  { text: "جعل الله فجر عيدكم نوراً، وظهره سروراً", author: "دعاء طيب" },
  { text: "عيدية ونصيب من الفرح لمن سكنوا القلب", author: "للغوالي" },
  { text: "أدام الله بياض قلوبكم كما ألبسكم ثياب العيد", author: "من الأعماق" },
  { text: "نسأل الله أن يتقبل منا ومنكم صالح الأعمال", author: "توديع رمضان" },
  { text: "بكل زخة مطر وبكل رشة عطر، عيدكم مبارك", author: "شوق المحب" },
];

function WishCard({ wish }) {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.to(cardRef.current, {
      y: "random(-20, 20)",
      duration: "random(4, 6)",
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      delay: Math.random() * 2
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="wish-card group transition-all duration-500 hover:-translate-y-6 flex-shrink-0 relative overflow-hidden rounded-[26px] cursor-pointer p-10 md:p-12 text-center"
      style={{ 
        minWidth: "360px", 
        maxWidth: "420px", 
        margin: "0 28px", 
        background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
        border: "2px solid rgba(255,255,255,0.1)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 rounded-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[var(--vibrant-cyan)]/20 via-transparent to-[var(--vibrant-pink)]/20" />
      
      <div className="flex justify-center gap-1.5 mb-7 opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 drop-shadow-lg">
        <FaStar className="text-[var(--gold)] text-sm" />
        <FaStar className="text-[var(--gold)] text-base" />
        <FaStar className="text-[var(--gold)] text-sm" />
      </div>

      <p
        className="text-[var(--dark-text)] leading-relaxed mb-7 text-lg md:text-xl tracking-wide min-h-[110px] flex items-center justify-center font-bold relative z-10 group-hover:text-white transition-colors duration-300"
        style={{ fontFamily: "Aref Ruqaa, serif" }}
      >
        &quot;{wish.text}&quot;
      </p>

      <div className="flex items-center justify-center gap-2.5 text-[var(--vibrant-cyan)] text-base font-bold font-ruqaa relative z-10 group-hover:text-[var(--gold)] transition-colors duration-300">
        <FaHeart className="text-[var(--vibrant-pink)] text-sm group-hover:rotate-12 transition-transform duration-300" />
        {wish.author}
      </div>

      <div className="absolute inset-0 rounded-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(6,182,212,0.2), transparent 70%)",
          boxShadow: "inset 0 0 30px rgba(6,182,212,0.1)"
        }}
      />
    </div>
  );
}

export default function WishesSection() {
  const sectionRef = useRef(null);
  const title1Ref = useRef(null);
  const track1Ref = useRef(null);
  const track2Ref = useRef(null);
  const quoteRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title with scale and rotation
      gsap.fromTo(title1Ref.current, 
        { 
          y: -100, 
          opacity: 0, 
          scale: 0.6,
          rotationX: 60,
          filter: "blur(30px)"
        }, 
        { 
          y: 0, 
          opacity: 1, 
          scale: 1,
          rotationX: 0,
          filter: "blur(0px)",
          duration: 1.4, 
          ease: "elastic.out(1.2, 0.6)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" }
        }
      );

      // Marquee 1 - Speed changes with scroll velocity
      const marquee1 = gsap.to(track1Ref.current, {
        xPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
          onUpdate: (self) => {
            gsap.to(track1Ref.current, {
              x: self.getVelocity() * 0.05,
              overwrite: "auto",
              duration: 0.1
            });
          }
        }
      });

      // Marquee 2 - Opposite direction with twist
      gsap.to(track2Ref.current, {
        xPercent: 30,
        rotation: 5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        }
      });

      // Quote 3D reveal with glow
      gsap.fromTo(quoteRef.current,
        { 
          opacity: 0, 
          rotationX: -80,
          rotationY: 30,
          y: 120,
          filter: "blur(40px)",
          transformPerspective: 1000
        },
        { 
          opacity: 1, 
          rotationX: 0,
          rotationY: 0,
          y: 0,
          filter: "blur(0px)",
          duration: 1.6, 
          ease: "elastic.out(1.1, 0.6)",
          scrollTrigger: { trigger: quoteRef.current, start: "top 80%" }
        }
      );

      // Quote glow animation
      gsap.to(quoteRef.current, {
        boxShadow: [
          "0 0 20px rgba(234,179,8,0)",
          "0 0 40px rgba(234,179,8,0.4)",
          "0 0 20px rgba(234,179,8,0)"
        ],
        duration: 3,
        repeat: -1,
        ease: "sine.inOut",
        delay: 1.6
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const half = Math.ceil(wishes.length / 2);
  const row1 = wishes.slice(0, half);
  const row2 = wishes.slice(half);

  const duplicatedRow1 = [...row1, ...row1, ...row1, ...row1];
  const duplicatedRow2 = [...row2, ...row2, ...row2, ...row2];

  return (
    <section
      id="wishes"
      ref={sectionRef}
      className="py-36 relative overflow-hidden pattern-bg min-h-screen flex flex-col justify-center"
      style={{
        background: "linear-gradient(180deg, var(--bg-top) 0%, var(--bg-bottom) 100%)",
      }}
    >
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[var(--vibrant-pink)]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10 w-full mb-48 text-center">
        <h2 ref={title1Ref} className="text-5xl md:text-7xl font-ruqaa text-gradient-primary drop-shadow-[0_0_30px_rgba(244,63,94,0.4)] pb-8 pt-4">
          رسائل التهنئة والعيدية
        </h2>
        <div className="w-40 h-1.5 bg-gradient-to-r from-transparent via-[var(--vibrant-cyan)] via-[var(--vibrant-pink)] to-transparent mx-auto mt-10 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.6)]" />
      </div>

      {/* Row 1 - Moving left */}
      <div className="overflow-hidden mb-44 flex w-full relative" dir="ltr" style={{ 
        maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)", 
        WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)" 
      }}>
        <div ref={track1Ref} className="flex gap-12 py-14 w-max" style={{ transform: "translateX(-20%)" }}>
          {duplicatedRow1.map((wish, i) => (
            <WishCard key={`r1-${i}`} wish={wish} />
          ))}
        </div>
      </div>

      {/* Row 2 - Moving right */}
      <div className="overflow-hidden mb-48 flex w-full relative" dir="ltr" style={{ 
        maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)", 
        WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)" 
      }}>
        <div ref={track2Ref} className="flex gap-12 py-14 w-max" style={{ transform: "translateX(-40%)" }}>
          {duplicatedRow2.map((wish, i) => (
            <WishCard key={`r2-${i}`} wish={wish} />
          ))}
        </div>
      </div>

      {/* Quote with dramatic effects */}
      <div className="section-container relative z-10">
        <div
          ref={quoteRef}
          className="p-14 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden group rounded-[28px] backdrop-blur-2xl transition-all duration-500"
          style={{ 
            background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02))",
            border: "2px solid rgba(212,175,55,0.3)",
            boxShadow: "0 0 60px rgba(234,179,8,0.2)"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--gold)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 group-hover:translate-x-full -translate-x-full rounded-[28px]" />

          <div className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(6,182,212,0.1), transparent 70%)"
            }}
          />

          <p className="text-gradient-primary text-2xl md:text-4xl leading-relaxed font-bold font-ruqaa mb-8 drop-shadow-md relative z-10">
            &quot;قُلْ بِفَضْلِ اللَّهِ وَبِرَحْمَتِهِ فَبِذَٰلِكَ فَلْيَفْرَحُوا هُوَ خَيْرٌ&quot;
          </p>
          <p className="text-[var(--gold)] mt-8 text-2xl font-ruqaa font-bold tracking-widest drop-shadow-md relative z-10">— سورة يونس</p>
        </div>
      </div>
    </section>
  );
}