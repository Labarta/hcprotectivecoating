"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Wind,
  Paintbrush,
  Fuel,
  Building2,
  Home,
  Droplets,
  Layers,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const serviceImages = [
  "/images/servicios/sandblasting.jpg",
  "/images/servicios/industrial-coating.jpg",
  "/images/servicios/tank-coating.jpg",
  "/images/servicios/bridge-coating.jpg",
  "/images/servicios/roof-coating.jpg",
  "/images/servicios/pressure-washing.jpg",
  "/images/servicios/metal-ceiling.jpg",
  "/images/servicios/maintenance.jpg",
];

const icons = [Wind, Paintbrush, Fuel, Building2, Home, Droplets, Layers, Wrench];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1e3f] mb-2">
            {t.services.title}
          </h2>
          <p className="text-[#d4a017] font-semibold text-lg">
            {t.services.subtitle}
          </p>
          <div className="w-20 h-1 bg-[#d4a017] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.items.map((service, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#d4a017]/40"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={serviceImages[index]}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e3f]/80 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <div className="bg-[#d4a017] rounded-lg p-2 shadow-lg">
                      <Icon className="text-[#0a1e3f]" size={20} />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#0a1e3f] mb-2 text-base leading-snug group-hover:text-[#d4a017] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#5a6b7e] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
