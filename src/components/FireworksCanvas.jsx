"use client";

import { useEffect, useRef } from "react";

export default function FireworksCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "#FFD700", "#FF6B6B", "#4ECDC4", "#A855F7",
      "#10B981", "#F59E0B", "#EC4899", "#3B82F6",
    ];

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.size = Math.random() * 4 + 2;
        this.gravity = 0.15;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.vx *= 0.98;
        this.life -= this.decay;
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * this.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const burst = (x, y) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 60 + Math.random() * 40;
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y, color));
      }
    };

    // Initial bursts
    const launchInitial = () => {
      const positions = [
        [canvas.width * 0.25, canvas.height * 0.3],
        [canvas.width * 0.75, canvas.height * 0.25],
        [canvas.width * 0.5, canvas.height * 0.35],
        [canvas.width * 0.1, canvas.height * 0.5],
        [canvas.width * 0.9, canvas.height * 0.4],
      ];
      positions.forEach(([x, y], i) => {
        setTimeout(() => burst(x, y), i * 400);
      });
    };
    launchInitial();

    // Auto periodic fireworks
    const interval = setInterval(() => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.6;
      burst(x, y);
    }, 1800);

    // Click to burst
    const handleClick = (e) => burst(e.clientX, e.clientY);
    canvas.addEventListener("click", handleClick);

    const animate = () => {
      ctx.fillStyle = "rgba(6, 20, 13, 0.15)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter((p) => p.life > 0);
      particles.forEach((p) => { p.update(); p.draw(); });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(interval);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ pointerEvents: "none" }}
    />
  );
}
