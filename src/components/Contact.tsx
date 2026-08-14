"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#f4f6f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1e3f] mb-2">
            {t.contact.title}
          </h2>
          <p className="text-[#d4a017] font-semibold text-lg">
            {t.contact.subtitle}
          </p>
          <div className="w-20 h-1 bg-[#d4a017] mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#0a1e3f] rounded-2xl p-6 sm:p-8 text-white"
          >
            <h3 className="text-xl font-bold mb-6 text-[#d4a017]">
              {t.contact.info.title}
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="bg-[#d4a017]/20 rounded-lg p-3 flex-shrink-0">
                  <Phone className="text-[#d4a017]" size={20} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wide mb-1">
                    {t.contact.info.direct}
                  </p>
                  <p className="text-white font-medium">(410) 698-3725</p>
                  <p className="text-white/60 text-sm">hgarciaprotective@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#d4a017]/20 rounded-lg p-3 flex-shrink-0">
                  <Phone className="text-[#d4a017]" size={20} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wide mb-1">
                    {t.contact.info.office}
                  </p>
                  <p className="text-white font-medium">(410) 440-6690</p>
                  <p className="text-white/60 text-sm">hcprotectivecoatings@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#d4a017]/20 rounded-lg p-3 flex-shrink-0">
                  <Mail className="text-[#d4a017]" size={20} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wide mb-1">
                    {t.contact.info.address}
                  </p>
                  <p className="text-white text-sm">
                    Calle Pablo Velasquez A21, Urb. Rosa Maria, Carolina P.R. 00986
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0a1e3f] mb-1">
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/20 outline-none transition-all text-[#0a1e3f]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a1e3f] mb-1">
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/20 outline-none transition-all text-[#0a1e3f]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a1e3f] mb-1">
                  {t.contact.form.phone}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/20 outline-none transition-all text-[#0a1e3f]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0a1e3f] mb-1">
                  {t.contact.form.message}
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/20 outline-none transition-all text-[#0a1e3f] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#d4a017] text-[#0a1e3f] font-bold rounded-lg hover:bg-[#e8b923] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg"
              >
                {status === "sending" ? (
                  t.contact.form.sending
                ) : (
                  <>
                    {t.contact.form.submit}
                    <Send size={18} />
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-3 rounded-lg">
                  <CheckCircle size={18} />
                  <p className="text-sm">{t.contact.form.success}</p>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg">
                  <AlertCircle size={18} />
                  <p className="text-sm">{t.contact.form.error}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
