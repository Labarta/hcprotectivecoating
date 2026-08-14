"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, Mail, MapPin, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function President() {
  const { t } = useLanguage();

  return (
    <section id="president" className="py-20 sm:py-28 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {t.president.title}
          </h2>
          <div className="w-20 h-1 bg-[#d4a017] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#d4a017] rounded-2xl transform rotate-3 transition-transform duration-500" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#d4a017]/30">
                <Image
                  src="/images/presidente/henry-garcia.jpg"
                  alt={t.president.name}
                  width={400}
                  height={500}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
              {t.president.name}
            </h3>
            <p className="text-[#d4a017] font-semibold text-lg mb-1">
              {t.president.role}
            </p>
            <div className="flex items-center gap-2 mb-6">
              <BadgeCheck className="text-[#d4a017]" size={18} />
              <span className="text-white/80 text-sm">{t.president.certification}</span>
            </div>

            <p className="text-white/70 leading-relaxed mb-6 text-sm sm:text-base">
              {t.president.bio}
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-[#d4a017]/20 rounded-lg p-2 flex-shrink-0">
                  <Phone className="text-[#d4a017]" size={16} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wide">
                    {t.president.contact.direct}
                  </p>
                  <p className="text-white text-sm font-medium">(410) 698-3725</p>
                  <p className="text-white/60 text-xs">hgarciaprotective@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#d4a017]/20 rounded-lg p-2 flex-shrink-0">
                  <Phone className="text-[#d4a017]" size={16} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wide">
                    {t.president.contact.office}
                  </p>
                  <p className="text-white text-sm font-medium">(410) 440-6690</p>
                  <p className="text-white/60 text-xs">hcprotectivecoatings@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#d4a017]/20 rounded-lg p-2 flex-shrink-0">
                  <MapPin className="text-[#d4a017]" size={16} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wide">
                    {t.contact.info.address}
                  </p>
                  <p className="text-white text-sm">{t.president.contact.address}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
