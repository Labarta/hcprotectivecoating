"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const projectData = [
  { img: "/images/trabajos/bridge-pr-1.jpg", filter: "bridges" },
  { img: "/images/trabajos/bridge-pr-2.jpg", filter: "bridges" },
  { img: "/images/trabajos/bridge-pr-3.jpg", filter: "bridges" },
  { img: "/images/trabajos/best-petroleum-1.jpg", filter: "tanks" },
  { img: "/images/trabajos/best-petroleum-2.jpg", filter: "tanks" },
  { img: "/images/trabajos/best-gulf-1.jpg", filter: "tanks" },
  { img: "/images/trabajos/buckeye-1.jpg", filter: "tanks" },
  { img: "/images/trabajos/buckeye-2.jpg", filter: "tanks" },
  { img: "/images/trabajos/pr-ferries-1.jpg", filter: "marine" },
  { img: "/images/trabajos/pr-energy-1.jpg", filter: "energy" },
  { img: "/images/trabajos/yabucoa-1.jpg", filter: "industrial" },
  { img: "/images/trabajos/steel-pipes-1.jpg", filter: "industrial" },
  { img: "/images/trabajos/corco-1.png", filter: "industrial" },
];

const projectTitles = [
  "Blast & Coat - Tallest Bridge in PR",
  "Blast & Coat - Tallest Bridge in PR",
  "Blast & Coat - Tallest Bridge in PR",
  "Best Petroleum (Gulf) PR - 3 Tanks",
  "Best Petroleum (Gulf) PR - 3 Tanks",
  "Best Petroleum (Gulf) PR",
  "Buckeyes Caribbean Terminal",
  "Buckeyes Caribbean Terminal",
  "Barco La Princesa - PR Ferries",
  "Puerto Rico Energy",
  "Yabucoa PR - Caribbean Terminal",
  "Steel and Pipes PR",
  "CORCO - Commonwealth Oil Refinery",
];

export default function Projects() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<string>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filters = [
    { key: "all", label: t.projects.filters.all },
    { key: "bridges", label: t.projects.filters.bridges },
    { key: "tanks", label: t.projects.filters.tanks },
    { key: "marine", label: t.projects.filters.marine },
    { key: "energy", label: t.projects.filters.energy },
    { key: "industrial", label: t.projects.filters.industrial },
  ];

  const filteredProjects = projectData
    .map((p, index) => ({ ...p, index, title: projectTitles[index] }))
    .filter((p) => filter === "all" || p.filter === filter);

  return (
    <section id="projects" className="py-20 sm:py-28 section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            {t.projects.title}
          </h2>
          <p className="text-[#d4a017] font-semibold text-lg">
            {t.projects.subtitle}
          </p>
          <div className="w-20 h-1 bg-[#d4a017] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                filter === f.key
                  ? "bg-[#d4a017] text-[#0a1e3f]"
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.index}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                onClick={() => setLightbox(project.index)}
                className="group relative cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-56 sm:h-48">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e3f]/90 via-[#0a1e3f]/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-[#d4a017] rounded-full p-3">
                      <ZoomIn className="text-[#0a1e3f]" size={24} />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white text-xs sm:text-sm font-medium truncate">
                      {project.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={projectData[lightbox].img}
                alt={projectTitles[lightbox]}
                fill
                className="object-contain"
                sizes="100vw"
              />
              <p className="absolute bottom-4 left-0 right-0 text-center text-white text-sm">
                {projectTitles[lightbox]}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
