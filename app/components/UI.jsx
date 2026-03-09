"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* ---- Mouse-following gradient orb (desktop only) ---- */
export function MouseOrb() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setVisible(true);
    const handler = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  if (!visible) return null;
  return (
    <div
      className="fixed pointer-events-none z-[9999] w-[400px] h-[400px] rounded-full"
      style={{
        left: pos.x,
        top: pos.y,
        transform: "translate(-50%, -50%)",
        background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
        transition: "left 0.06s linear, top 0.06s linear",
      }}
    />
  );
}

/* ---- Page loader ---- */
export function PageLoader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={hidden ? { opacity: 0 } : {}}
      transition={{ duration: 0.5 }}
      onAnimationComplete={() => hidden && setHidden(true)}
      className={`fixed inset-0 z-[99999] bg-[#050508] flex items-center justify-center ${
        hidden ? "pointer-events-none" : ""
      }`}
    >
      <div className="w-9 h-9 rounded-full border-[3px] border-indigo-500/20 border-t-indigo-500 animate-spin" />
    </motion.div>
  );
}

/* ---- Section divider ---- */
export function Divider() {
  return <div className="section-divider" />;
}
