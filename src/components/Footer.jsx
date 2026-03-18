"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaHeart,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const socialRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer content entrance
      gsap.fromTo(
        contentRef.current,
        {
          y: 80,
          opacity: 0,
          filter: "blur(15px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
          },
        },
      );

      // Social icons stagger entrance
      const socialIcons = socialRef.current?.children || [];
      if (socialIcons.length > 0) {
        gsap.fromTo(
          socialIcons,
          {
            scale: 0,
            opacity: 0,
            y: 40,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "back.out(1.2)",
            delay: 0.2,
          },
        );

        // Social icons hover effect
        Array.from(socialIcons).forEach((icon) => {
          icon.addEventListener("mouseenter", () => {
            gsap.to(icon, {
              scale: 1.25,
              y: -8,
              duration: 0.3,
              ease: "power2.out",
            });
          });

          icon.addEventListener("mouseleave", () => {
            gsap.to(icon, {
              scale: 1,
              y: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          });
        });

        // Floating for social icons
        Array.from(socialIcons).forEach((icon, i) => {
          gsap.to(icon, {
            y: "random(-10, 10)",
            duration: "random(3, 5)",
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            delay: i * 0.1,
          });
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative py-16 md:py-24 pattern-bg overflow-hidden border-t border-white/10"
      style={{
        background:
          "linear-gradient(to top, var(--bg-bottom) 0%, var(--bg-top) 100%)",
      }}
    >
      {/* Background glows - subtle */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-[var(--vibrant-cyan)]/3 rounded-full blur-[80px] pointer-events-none opacity-20" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[var(--vibrant-pink)]/3 rounded-full blur-[80px] pointer-events-none opacity-15" />

      <div className="section-container relative z-10">
        <div ref={contentRef} className="opacity-0">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="flex flex-col items-center sm:items-start gap-2">
              <h3 className="text-xl font-ruqaa font-bold text-gradient-gold">
                عيد الفطر
              </h3>
              <p className="text-[var(--dark-text)] opacity-70 text-sm leading-relaxed font-bold">
                فرحة الفطر وجمع الأحباب
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col items-center sm:items-start gap-3">
              <h4 className="text-lg font-ruqaa font-bold text-[var(--vibrant-cyan)]">
                روابط
              </h4>
              <div className="flex flex-col gap-2">
                {["التهاني", "الذكريات", "العد التنازلي"].map((link, i) => (
                  <a
                    key={i}
                    href={`#${link === "التهاني" ? "greeting" : link === "الذكريات" ? "gallery" : "countdown"}`}
                    className="text-[var(--dark-text)] opacity-70 hover:text-[var(--vibrant-cyan)] text-sm font-bold transition-colors duration-300"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col items-center sm:items-start gap-3">
              <h4 className="text-lg font-ruqaa font-bold text-[var(--vibrant-pink)]">
                تواصل
              </h4>
              <div className="flex flex-col gap-2 text-sm font-bold">
                <p className="text-[var(--dark-text)] opacity-70">
                  📧 info@eid.com
                </p>
                <p className="text-[var(--dark-text)] opacity-70">
                  📱 +20 123 456
                </p>
              </div>
            </div>

            {/* Social */}
            <div className="flex flex-col items-center sm:items-end gap-3">
              <h4 className="text-lg font-ruqaa font-bold text-[var(--gold)]">
                تواصل معنا
              </h4>
              <div ref={socialRef} className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[var(--vibrant-cyan)]/20 flex items-center justify-center border border-[var(--vibrant-cyan)]/40 hover:border-[var(--vibrant-cyan)] hover:bg-[var(--vibrant-cyan)]/30 transition-all duration-300"
                >
                  <FaFacebook className="text-sm text-[var(--vibrant-cyan)]" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[var(--vibrant-pink)]/20 flex items-center justify-center border border-[var(--vibrant-pink)]/40 hover:border-[var(--vibrant-pink)] hover:bg-[var(--vibrant-pink)]/30 transition-all duration-300"
                >
                  <FaTwitter className="text-sm text-[var(--vibrant-pink)]" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[var(--gold)]/20 flex items-center justify-center border border-[var(--gold)]/40 hover:border-[var(--gold)] hover:bg-[var(--gold)]/30 transition-all duration-300"
                >
                  <FaInstagram className="text-sm text-[var(--gold)]" />
                </a>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#25D366]/20 flex items-center justify-center border border-[#25D366]/40 hover:border-[#25D366] hover:bg-[#25D366]/30 transition-all duration-300"
                >
                  <FaWhatsapp className="text-sm text-[#25D366]" />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[var(--gold)]/30 to-transparent my-8" />

          {/* Bottom */}
          <div className="text-center">
            <p className="text-[var(--dark-text)] opacity-70 text-sm font-bold mb-2 flex items-center justify-center gap-1">
              صُنِع بـ{" "}
              <FaHeart className="text-[var(--vibrant-pink)] text-xs" /> من
              أجلكم
            </p>
            <p className="text-[var(--dark-text)] opacity-70 text-sm py-8 font-bold">
                مصطفي محمد ابراهيم : made by 
            </p>
            <p className="text-[var(--dark-text)] opacity-60 text-xs font-bold">
              © 2026 عيد الفطر المبارك | كل عام وأنتم بألف خير
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
