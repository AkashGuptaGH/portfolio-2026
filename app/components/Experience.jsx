"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, TrendingUp, Lightbulb } from "lucide-react";

/* ---------- Education ---------- */
const education = [
  {
    period: "2024 — Present",
    title: "B.Tech — Computer Science & Engineering",
    institution: "2nd Year Student",
    desc: "Pursuing a degree in Computer Science with a focus on software development, data structures, algorithms, and system design.",
  },
];

/* ---------- Projects Highlight ---------- */
const highlights = [
  {
    icon: TrendingUp,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    title: "Built PawAdopt",
    desc: "Full-stack pet adoption portal using React.js + Java Spring Boot with Razorpay payments, deployed on Vercel & Render.",
  },
  {
    icon: Lightbulb,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    title: "Rapid Prototyping",
    desc: "Built multiple web apps — Pomodoro Tracker, Expense Tracker, To-Do List — using AI-assisted workflows.",
  },
  {
    icon: BookOpen,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    title: "AI-Driven Development",
    desc: "Leveraging tools like Cursor, Claude, and Antigravity to build faster, smarter, and more efficiently.",
  },
];

/* ---------- Currently Learning ---------- */
const learning = [
  "Advanced Backend Development",
  "System Design",
  "AI Application Development",
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="relative py-28 md:py-36">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">Background</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Experience & Learning</h2>
        </motion.div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl p-7 mb-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <BookOpen className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <span className="text-xs text-indigo-400 font-medium">{education[0].period}</span>
              <h3 className="text-lg font-semibold text-white mt-0.5">{education[0].title}</h3>
              <p className="text-sm text-slate-500 mb-2">{education[0].institution}</p>
              <p className="text-sm text-slate-400 leading-relaxed">{education[0].desc}</p>
            </div>
          </div>
        </motion.div>

        {/* Highlights grid */}
        <div className="grid sm:grid-cols-3 gap-5 mb-8">
          {highlights.map((h, i) => {
            const Icon = h.icon;
            return (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.18 + i * 0.08 }}
                className="glass rounded-2xl p-5"
              >
                <div className={`w-10 h-10 rounded-xl ${h.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${h.color}`} />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1.5">{h.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{h.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="glass rounded-2xl p-7"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-violet-400" />
            </div>
            <h3 className="text-white font-semibold">Currently Learning</h3>
          </div>
          <div className="flex flex-col gap-3">
            {learning.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.07 }}
                className="flex items-center gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                <span className="text-sm text-slate-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
