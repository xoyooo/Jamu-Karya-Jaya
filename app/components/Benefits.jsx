"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Phone, ShoppingBag, Facebook } from "lucide-react";

export default function Benefits() {
  const manfaat = ["Menjaga daya tahan tubuh", "Melancarkan sistem pencernaan", "Mengurangi rasa sakit dan peradangan", "Meningkatkan energi dan kebugaran", "Membantu detoksifikasi tubuh", "Menunjang kesehatan kulit dan penampilan"];

  const cara = [
    { icon: Phone, text: "Hubungi nomor WhatsApp yang tertera" },
    { icon: ShoppingBag, text: "Klik link Shopee atau Tokopedia yang tersedia" },
    { icon: Facebook, text: "Hubungi melalui halaman Facebook resmi kami" },
  ];

  return (
    <section id="manfaat" className="relative py-20 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/pattern-leaf.png')] opacity-5 bg-repeat"></div>
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8">Manfaat Jamu</h2>
          <div className="space-y-4">
            {manfaat.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 bg-white border border-amber-100 hover:border-amber-300 hover:shadow-md hover:scale-[1.02] transition-all duration-300 rounded-lg p-4">
                <CheckCircle2 className="text-amber-700 w-5 h-5 flex-shrink-0" />
                <p className="text-stone-800 text-sm md:text-base font-medium leading-relaxed">{m}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900 text-center mb-8">Cara Pesan</h2>
          <div className="space-y-5">
            {cara.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 bg-amber-100/80 hover:bg-amber-100 border border-amber-200 rounded-lg p-4 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300">
                  <div className="bg-amber-700 text-white rounded-full p-2 flex items-center justify-center w-9 h-9 shadow-md">
                    <Icon size={18} />
                  </div>
                  <p className="text-stone-800 text-sm md:text-base font-medium leading-relaxed">{c.text}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-300 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
}
