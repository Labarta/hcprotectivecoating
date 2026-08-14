"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const slides = [
  { src: "/images/hero/hero-1.jpg", captionKey: "slide1" as const },
  { src: "/images/hero/hero-2.jpg", captionKey: "slide2" as const },
  { src: "/images/hero/hero-3.jpg", captionKey: "slide3" as const },
  { src: "/images/hero/hero-4.jpg", captionKey: "slide4" as const },
  { src: "/images/hero/hero-5.jpg", captionKey: "slide5" as const },
  { src: "/images/hero/hero-6.jpg", captionKey: "slide6" as const },
];

export default function Hero() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] w-full overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].src}
            alt={t.hero[slides[current].captionKey]}
            fill
            className="object-cover"
            priority={current === 0}
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="inline-block mb-6"
          >
            <Image
              src="/logo.png"
              alt="H&C Protective Coating"
              width={120}
              height={120}
              className="mx-auto rounded-full bg-white/10 p-2 backdrop-blur-sm"
              priority
            />
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
            {t.hero.title}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-[#d4a017] font-semibold mb-3">
            {t.hero.subtitle}
          </p>

          <p className="text-base sm:text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            {t.hero.tagline}
          </p>

          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="text-sm sm:text-base text-white/60 mb-8 italic"
            >
              {t.hero[slides[current].captionKey]}
            </motion.p>
          </AnimatePresence>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#d4a017] text-[#0a1e3f] font-bold rounded-lg hover:bg-[#e8b923] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {t.hero.cta}
              <ArrowRight size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown
            size={32}
            className="text-white/50 animate-bounce"
          />
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              current === index
                ? "w-8 bg-[#d4a017]"
                : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
