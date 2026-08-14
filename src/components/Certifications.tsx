"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Shield, BadgeCheck, FileCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const certImages = [
  "/images/certificados/osha.png",
  "/images/certificados/cip-level1.png",
  "/images/certificados/coatings-inspector.png",
  "/images/certificados/bloodborne.png",
  "/images/certificados/ethics-corrosion.png",
  "/images/certificados/registro-comerciante.png",
  "/images/certificados/adiestramiento.png",
  "/images/certificados/organization.png",
];

const certIcons = [Shield, BadgeCheck, Award, FileCheck, Award, FileCheck, BadgeCheck, Shield];

export default function Certifications() {
  const { t } = useLanguage();

  return (
    <section id="certifications" className="py-20 sm:py-28 bg-[#f4f6f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1e3f] mb-2">
            {t.certifications.title}
          </h2>
          <p className="text-[#d4a017] font-semibold text-lg">
            {t.certifications.subtitle}
          </p>
          <div className="w-20 h-1 bg-[#d4a017] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.certifications.items.map((cert, index) => {
            const Icon = certIcons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group bg-white rounded-xl p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#d4a017]/40"
              >
                <div className="relative h-32 sm:h-40 mb-3 overflow-hidden rounded-lg bg-gray-50">
                  <Image
                    src={certImages[index]}
                    alt={cert.name}
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="text-[#d4a017] flex-shrink-0" size={18} />
                  <h3 className="font-bold text-[#0a1e3f] text-sm leading-snug">
                    {cert.name}
                  </h3>
                </div>
                <p className="text-xs text-[#5a6b7e]">
                  {cert.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
