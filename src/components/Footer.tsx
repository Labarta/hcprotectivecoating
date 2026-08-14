"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#projects", label: t.nav.projects },
    { href: "#certifications", label: t.nav.certifications },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#0a1e3f] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/logo.png"
                  alt="H&C Protective Coating"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="text-white font-bold text-lg block leading-tight">
                  H&C Protective
                </span>
                <span className="text-[#d4a017] text-xs block leading-tight">
                  Coating
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h4 className="text-[#d4a017] font-bold mb-4 text-sm uppercase tracking-wide">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#d4a017] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#d4a017] font-bold mb-4 text-sm uppercase tracking-wide">
              {t.footer.contact}
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="text-[#d4a017] flex-shrink-0" size={16} />
                <span className="text-white/60 text-sm">(410) 698-3725</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="text-[#d4a017] flex-shrink-0" size={16} />
                <span className="text-white/60 text-sm">(410) 440-6690</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="text-[#d4a017] flex-shrink-0" size={16} />
                <span className="text-white/60 text-sm">
                  hcprotectivecoatings@gmail.com
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="text-[#d4a017] flex-shrink-0 mt-0.5" size={16} />
                <span className="text-white/60 text-sm">
                  Calle Pablo Velasquez A21, Urb. Rosa Maria, Carolina P.R. 00986
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} H&C Protective Coating. {t.footer.rights}
          </p>
          <p className="text-white/40 text-xs">
            Henry García &mdash; President & Project Manager
          </p>
        </div>
      </div>
    </footer>
  );
}
