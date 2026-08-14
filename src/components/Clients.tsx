"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

const clients = [
  { src: "/images/clientes/best-petroleum.png", name: "Best Petroleum" },
  { src: "/images/clientes/buckeye.png", name: "Buckeye" },
  { src: "/images/clientes/steel-pipes.png", name: "Steel and Pipes" },
  { src: "/images/clientes/demaco.png", name: "Demaco" },
  { src: "/images/clientes/ac-logo.png", name: "Atlantic Caribbean" },
  { src: "/images/clientes/magellan.png", name: "Magellan" },
  { src: "/images/clientes/willbros.png", name: "Willbros" },
  { src: "/images/clientes/partner.png", name: "Partner" },
];

export default function Clients() {
  const { t } = useLanguage();

  return (
    <section id="clients" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1e3f] mb-2">
            {t.clients.title}
          </h2>
          <p className="text-[#d4a017] font-semibold text-lg">
            {t.clients.subtitle}
          </p>
          <div className="w-20 h-1 bg-[#d4a017] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex items-center justify-center bg-[#f4f6f9] rounded-xl p-6 sm:p-8 h-32 hover:shadow-lg transition-all duration-300 hover:bg-white border border-gray-100 hover:border-[#d4a017]/30"
            >
              <div className="relative w-full h-16 flex items-center justify-center">
                <Image
                  src={client.src}
                  alt={client.name}
                  width={120}
                  height={60}
                  className="max-h-16 w-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
