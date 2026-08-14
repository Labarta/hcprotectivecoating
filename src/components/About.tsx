"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Award, Briefcase, Users, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const { t } = useLanguage();

  const stats = [
    { icon: Award, value: 15, suffix: "+", label: t.about.stats.experience },
    { icon: Briefcase, value: 200, suffix: "+", label: t.about.stats.projects },
    { icon: Users, value: 50, suffix: "+", label: t.about.stats.clients },
    { icon: BadgeCheck, value: 8, suffix: "", label: t.about.stats.certifications },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#f4f6f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/servicios/industrial-coating.jpg"
                alt="Industrial coating work"
                width={600}
                height={450}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e3f]/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden lg:block">
              <div className="bg-[#0a1e3f] text-[#d4a017] px-6 py-4 rounded-xl shadow-xl">
                <p className="text-3xl font-bold">NACE</p>
                <p className="text-sm text-white/80">Certified</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1e3f] mb-2">
              {t.about.title}
            </h2>
            <p className="text-[#d4a017] font-semibold mb-6 text-lg">
              {t.about.subtitle}
            </p>
            <p className="text-[#5a6b7e] leading-relaxed mb-8 text-base sm:text-lg">
              {t.about.description}
            </p>

            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 sm:p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <stat.icon className="text-[#d4a017] mb-2" size={28} />
                  <p className="text-2xl sm:text-3xl font-bold text-[#0a1e3f]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#5a6b7e] mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
