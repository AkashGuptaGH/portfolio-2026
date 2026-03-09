"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, Heart, Timer, Wallet, CheckSquare, Car, Droplets } from "lucide-react";

const projects = [
  {
    title: "PawAdopt – Pet Adoption Portal",
    desc: "Full-stack pet adoption and care shopping platform with smooth UI, REST API, Razorpay payment integration, and Spring Boot backend.",
    tech: ["React.js", "Java Spring Boot", "MySQL", "Tailwind CSS", "Razorpay"],
    icon: Heart,
    gradient: "from-rose-600/20 to-pink-600/20",
    iconColor: "text-rose-400/60",
    hoverBg: "bg-rose-600/10",
    live: "https://pawadoptlife.vercel.app",
    repo: "https://github.com/AkashGuptaGH/PAWADOPT",
  },
  {
    title: "Pomodoro Tracker",
    desc: "Minimalist productivity timer built with HTML, CSS, JavaScript, and Vue.js to manage focus sessions using the Pomodoro technique.",
    tech: ["Vue.js", "HTML", "CSS", "JavaScript"],
    icon: Timer,
    gradient: "from-amber-600/20 to-orange-600/20",
    iconColor: "text-amber-400/60",
    hoverBg: "bg-amber-600/10",
    live: "#",
    repo: "https://github.com/AkashGuptaGH/Pomodoro-Tracker",
  },
  {
    title: "Expense Tracker",
    desc: "Simple and clean expense tracking app to log, categorize, and visualize personal spending with an intuitive interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: Wallet,
    gradient: "from-emerald-600/20 to-teal-600/20",
    iconColor: "text-emerald-400/60",
    hoverBg: "bg-emerald-600/10",
    live: "#",
    repo: "https://github.com/AkashGuptaGH/Expense-Tracker",
  },
  {
    title: "To-Do List",
    desc: "Feature-rich task management app with add, edit, delete, and completion tracking built with vanilla web technologies.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: CheckSquare,
    gradient: "from-indigo-600/20 to-violet-600/20",
    iconColor: "text-indigo-400/60",
    hoverBg: "bg-indigo-600/10",
    live: "#",
    repo: "https://github.com/AkashGuptaGH/To-do-List",
  },
  {
    title: "Company Vehicle Management",
    desc: "Management system to track, assign, and monitor company vehicles including status reporting and department allocation.",
    tech: ["Java", "HTML", "CSS", "JavaScript"],
    icon: Car,
    gradient: "from-cyan-600/20 to-sky-600/20",
    iconColor: "text-cyan-400/60",
    hoverBg: "bg-cyan-600/10",
    live: "#",
    repo: "https://github.com/AkashGuptaGH/Company-Vehicle-Management",
  },
  {
    title: "siph2o",
    desc: "A creative web project exploring interactive design and functionality — one of my earliest experimentations with building web apps.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: Droplets,
    gradient: "from-fuchsia-600/20 to-purple-600/20",
    iconColor: "text-fuchsia-400/60",
    hoverBg: "bg-fuchsia-600/10",
    live: "#",
    repo: "https://github.com/AkashGuptaGH/siph2o",
  },
];

function handleMouseMove(e, cardEl) {
  const rect = cardEl.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  cardEl.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
}
function handleMouseLeave(cardEl) {
  cardEl.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)";
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Things I&apos;ve Built</h2>
          <p className="text-slate-500 mt-3 text-sm">
            Real projects from my{" "}
            <a
              href="https://github.com/AkashGuptaGH"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              GitHub
            </a>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                className="glass rounded-2xl overflow-hidden group cursor-default"
                style={{ transformStyle: "preserve-3d", transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
              >
                <div className={`h-44 bg-gradient-to-br ${p.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <Icon className={`w-12 h-12 ${p.iconColor} group-hover:scale-110 transition-transform duration-500`} />
                  <div className={`absolute inset-0 ${p.hoverBg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                </div>

                <div className="p-6">
                  <h3 className="text-base font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-400 mb-4 line-clamp-2">{p.desc}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.tech.map((t) => (
                      <span key={t} className="text-[11px] px-2 py-1 rounded-md bg-white/5 text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {p.live !== "#" && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
                      >
                        <ExternalLink size={13} /> Live Demo
                      </a>
                    )}
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1"
                    >
                      <Github size={13} /> Source
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
