"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-white/5 py-8"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">&copy; 2026 Akash Gupta. All rights reserved.</p>
        <p className="text-sm text-slate-600">Designed &amp; built with care.</p>
      </div>
    </motion.footer>
  );
}
