"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "شعر العيد", href: "#greeting" },
  { label: "موعد العيد", href: "#countdown" },
  { label: "طقوس الفطر", href: "#lanterns" },
  { label: "العيدية", href: "#wishes" },
];

import { FiMenu, FiX } from "react-icons/fi";
import { GiBalloons } from "react-icons/gi";
import Link from "next/link";



export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    // Initial entry animation for links
    gsap.fromTo(linksRef.current, 
      { y: -20, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.5 }
    );

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-top)] border-b border-white/5 py-4 shadow-lg"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-4 group relative overflow-hidden">
          <div className="bg-[var(--glass)] p-2 rounded-full border border-white/10">
            <GiBalloons className="text-3xl text-[var(--vibrant-pink)]" />
          </div>
          <span
            className="font-black text-2xl md:text-3xl text-[var(--dark-text)] tracking-wider z-10"
            style={{ fontFamily: "Aref Ruqaa, serif" }}
          >
            عيد الفطر
          </span>
          <div className="absolute -bottom-2 right-0 w-0 h-0.5 bg-gradient-to-l from-[var(--vibrant-pink)] to-transparent transition-all duration-300 group-hover:w-full" />
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <li key={link.href} ref={el => linksRef.current[i] = el}>
              <a
                href={link.href}
                className="text-[var(--dark-text)] hover:text-[var(--vibrant-pink)] transition-all duration-300 text-[15px] font-bold relative group tracking-wide"
              >
                {link.label}
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-[var(--vibrant-pink)] rounded-full transition-all duration-300 group-hover:w-full group-hover:shadow-[0_0_10px_#EC4899]" />
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#wishes" className="btn-premium whitespace-nowrap">
            أرسل عيدية ✨
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[var(--vibrant-pink)] p-2 rounded-full hover:bg-[var(--vibrant-pink)]/10 transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="القائمة"
        >
          {menuOpen ? <FiX className="text-3xl" /> : <FiMenu className="text-3xl" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full p-4 transition-all duration-300 origin-top ${menuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}
      >
        <div className="p-6 flex flex-col gap-4 shadow-2xl rounded-2xl border border-white/5 bg-[var(--bg-top)]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-center font-bold text-lg text-[var(--dark-text)] hover:text-[var(--gold)] transition-colors py-3 border-b border-white/5"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#wishes" className="btn-premium text-center mt-4">
            أرسل عيدية ✨
          </a>
        </div>
      </div>
    </nav>
  );
}
