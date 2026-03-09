"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MapPin, Github, Linkedin, Twitter } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("sent");
        setTimeout(() => {
          setStatus("idle");
          e.target.reset();
        }, 3000);
      } else {
        setStatus("idle");
        alert("Something went wrong. Please try again or email me directly.");
      }
    } catch (error) {
      console.error(error);
      setStatus("idle");
      alert("Something went wrong. Please try again or email me directly.");
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 md:py-36">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Let&apos;s Connect</h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto">
            Have a project idea, collaboration, or just want to say hi? Drop me a message.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="md:col-span-3 space-y-5"
          >
            <div>
              <label htmlFor="name" className="text-sm text-slate-400 block mb-1.5">Name</label>
              <input id="name" type="text" className="form-input" placeholder="Your name" required />
            </div>
            <div>
              <label htmlFor="email" className="text-sm text-slate-400 block mb-1.5">Email</label>
              <input id="email" type="email" className="form-input" placeholder="you@example.com" required />
            </div>
            <div>
              <label htmlFor="message" className="text-sm text-slate-400 block mb-1.5">Message</label>
              <textarea id="message" rows={5} className="form-input resize-none" placeholder="Tell me about your idea…" required />
            </div>

            <motion.button
              type="submit"
              disabled={status !== "idle"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`glow-hover w-full py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 text-white transition-colors ${
                status === "sent" ? "bg-emerald-600" : "bg-indigo-600"
              }`}
            >
              {status === "idle" && (<>Send Message <Send size={16} /></>)}
              {status === "sending" && (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" className="opacity-75" />
                  </svg>
                  Sending…
                </>
              )}
              {status === "sent" && "Message Sent! ✓"}
            </motion.button>
          </motion.form>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 flex flex-col gap-8"
          >
            <div className="glass rounded-2xl p-6">
              <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <a
                  href="mailto:akashgupta6181@gmail.com"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-indigo-300 transition-colors"
                >
                  <Mail size={16} className="text-indigo-400 flex-shrink-0" />
                  akashgupta6181@gmail.com
                </a>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <MapPin size={16} className="text-indigo-400 flex-shrink-0" />
                  India
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Socials</h4>
              <div className="flex gap-3 flex-wrap">
                {[
                  { icon: Github, label: "GitHub", href: "https://github.com/AkashGuptaGH" },
                  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/akash-gupta-36942833b" },
                ].map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.03] border border-white/[0.06] text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/20 transition-colors"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
