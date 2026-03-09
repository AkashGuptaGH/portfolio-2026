"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Minigame from "./Minigame";

gsap.registerPlugin(ScrollTrigger);

/* Fade-up variant factory */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  /* GSAP counter animation */
  const statsRef = useRef(null);
  useEffect(() => {
    if (!statsRef.current) return;
    const counters = statsRef.current.querySelectorAll("[data-count]");
    counters.forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: target,
          duration: 1.5,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate() {
            el.textContent = Math.ceil(parseFloat(el.innerText)) + "+";
          },
        }
      );
    });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Minigame side */}
          <motion.div
            variants={fadeUp()}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="order-2 md:order-1"
          >
            <div className="relative group flex justify-center w-full">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative glass p-3 w-full max-w-[350px] rounded-[24px] pointer-events-auto">
                <Minigame />
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <div className="order-1 md:order-2">
            <motion.p
              variants={fadeUp()}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              About Me
            </motion.p>

            <motion.h2
              variants={fadeUp(0.08)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-3xl sm:text-4xl font-bold text-white mb-6"
            >
              Turning ideas into working
              <br /> products quickly.
            </motion.h2>

            <motion.p
              variants={fadeUp(0.14)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-slate-400 leading-relaxed mb-6"
            >
              I&apos;m a computer science student passionate about building software and experimenting with AI-assisted development. I enjoy turning ideas into working products quickly using modern tools and automation. My focus is on rapid prototyping, backend deployment, and creating interactive user experiences.
            </motion.p>

            <motion.p
              variants={fadeUp(0.18)}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-slate-400 leading-relaxed mb-8"
            >
              Currently, I&apos;m exploring AI-driven development workflows and building projects that combine traditional programming with modern AI tools. Tools like Cursor and Antigravity allow me to learn faster, prototype instantly, and deliver more.
            </motion.p>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4">
              {[
                { value: 2, label: "Years Coding" },
                { value: 15, label: "Projects" },
                { value: 8, label: "Technologies" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp(0.22 + i * 0.07)}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="glass p-4 rounded-xl text-center"
                >
                  <div
                    className="text-2xl font-bold text-white"
                    data-count={stat.value}
                  >
                    0+
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
