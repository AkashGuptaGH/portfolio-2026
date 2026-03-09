"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

/* Lazy-load Three.js scene (client only, no SSR) */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const headingRef = useRef(null);
  const taglineRef = useRef(null);

  /* ---- GSAP text animation (runs every mount, handles refresh) ---- */
  useEffect(() => {
    // Set initial state via GSAP so it works on every page load/refresh
    gsap.set(headingRef.current, { y: 60, opacity: 0, filter: "blur(8px)" });
    gsap.set(taglineRef.current, { y: 40, opacity: 0 });

    const ctx = gsap.context(() => {
      gsap.to(headingRef.current, {
        y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, ease: "power3.out", delay: 0.3
      });
      gsap.to(taglineRef.current, {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.6
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-indigo-500/[0.07] blur-[120px] top-[10%] left-[15%]" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-500/[0.06] blur-[100px] bottom-[5%] right-[10%]" />
      </div>

      {/* Grid bg */}
      <div className="grid-bg" />

      {/* Three.js Scene */}
      <HeroScene />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none mb-6"
        >
          <span className="gradient-text">Akash Gupta</span>
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-lg sm:text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto mb-10"
        >
          AI-Assisted Developer
          <br className="hidden sm:block" />
          Building applications using modern AI tools, automation, and rapid prototyping.
        </p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="glow-hover inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-indigo-600 text-white font-medium text-sm transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25"
          >
            View My Work
            <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition font-medium text-sm"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-20"
        >
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span className="text-[11px] uppercase tracking-widest">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center p-1">
              <motion.div
                className="w-1 h-2 rounded-full bg-slate-400"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
