"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

function Leaf({ delay = 0, x = 0, size = 1 }: { delay?: number; x?: number; size?: number }) {
  const [vh, setVh] = useState(0);

  useEffect(() => {
    setVh(window.innerHeight);
  }, []);

  if (!vh) return null;

  return (
    <motion.div
      className="absolute top-full"
      style={{ left: `${x}%`, width: `${20 * size}px`, height: `${30 * size}px` }}
      animate={{
        y: [0, -vh * 1.5],
        x: [0, Math.sin(delay) * 100],
        rotate: [0, 360 * (size * 2)],
        opacity: [0, 0.4, 0.4, 0],
      }}
      transition={{
        duration: 10 + size * 5,
        repeat: Infinity,
        delay,
        ease: "linear",
      }}
    >
      <svg viewBox="0 0 20 30" className="w-full h-full" fill="none">
        <path
          d="M10 30C10 30 0 20 0 10C0 4.477 4.477 0 10 0C15.523 0 20 4.477 20 10C20 20 10 30 10 30Z"
          fill="currentColor"
          className="text-forest-500/20"
        />
        <path
          d="M10 28C10 28 2 19 2 10C2 5.582 5.582 2 10 2C14.418 2 18 5.582 18 10C18 19 10 28 10 28Z"
          fill="currentColor"
          className="text-forest-400/15"
        />
      </svg>
    </motion.div>
  );
}

function FloatingOrb({
  className,
  size,
  delay = 0,
}: {
  className: string;
  size: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className} ${size}`}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1511497584788-876760111969?w=1200&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-clay-900/90 via-[#0a2e1a]/90 to-clay-900/90" />
      </div>
      <div className="absolute inset-0 leaf-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-clay-900/80 via-transparent to-transparent" />
      <div className="absolute inset-0 noise-overlay" />

      <FloatingOrb className="bg-forest-500/15 top-1/4 -left-20" size="w-80 h-80" delay={0} />
      <FloatingOrb className="bg-forest-400/10 bottom-1/3 -right-20" size="w-96 h-96" delay={2} />
      <FloatingOrb className="bg-forest-400/10 top-1/3 right-1/4" size="w-64 h-64" delay={4} />

      {Array.from({ length: 8 }).map((_, i) => (
        <Leaf key={i} delay={i * 2} x={10 + i * 11} size={0.5 + Math.random() * 0.8} />
      ))}

      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-forest-500/5" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full border border-forest-400/5" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] rounded-full border border-forest-300/5" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/80 text-sm font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-forest-500" />
            </span>
            Educación ambiental · Sostenibilidad · Futuro verde
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] mb-8 tracking-tight"
        >
          Museo del
          <br />
          <span className="text-gradient">Reciclaje</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Descubre cómo pequeños cambios en nuestros hábitos pueden generar un
          impacto enorme en el planeta. Explora el fascinante mundo del reciclaje
          y únete al movimiento por un futuro sostenible.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/vidrio"
            className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-forest-500 to-forest-600 text-white font-semibold shadow-2xl shadow-forest-500/25 hover:shadow-forest-500/40 transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explorar Materiales
              <motion.svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
              initial={{ x: "-100%" }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.8 }}
            />
          </Link>
          <Link
            href="#about"
            className="px-8 py-4 rounded-xl glass text-white font-medium hover:bg-white/15 transition-all duration-500 border border-white/10"
          >
            Conocer Más
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-xs tracking-widest uppercase text-[10px]">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-2 rounded-full bg-white/50"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
