"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Wrench, Code2, Server, Layers, Terminal } from "lucide-react";

const categories = [
  {
    title: "Core Skills",
    icon: Zap,
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
    techs: [
      "AI-assisted development",
      "Prompt engineering",
      "Rapid prototyping",
      "Product building",
      "UI experimentation",
    ],
  },
  {
    title: "Tools I Use",
    icon: Wrench,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    techs: ["ChatGPT", "Claude", "Cursor", "Antigravity", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "Backend & Deployment",
    icon: Server,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    techs: [
      "API Integration",
      "Backend Deployment",
      "Git / GitHub",
      "Server Deployment",
      "Basic DevOps",
    ],
  },
  {
    title: "Platforms",
    icon: Layers,
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    techs: ["Vercel", "Render", "Railway"],
  },
  {
    title: "Programming Languages",
    icon: Terminal,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
    techs: ["C++", "Java", "Python", "C", "JavaScript (basic)", "HTML / CSS"],
  },
  {
    title: "Technologies",
    icon: Code2,
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-400",
    techs: ["HTML / CSS", "JavaScript basics", "APIs", "React.js", "Spring Boot", "MySQL"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">My Stack & Methodology</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl ${cat.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${cat.iconColor}`} />
                  </div>
                  <h3 className="text-white font-semibold">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.techs.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[13px] text-indigo-300 cursor-default transition-colors hover:bg-indigo-500/10 hover:border-indigo-500/20"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
