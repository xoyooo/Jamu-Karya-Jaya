"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="beranda" className="relative h-[90vh] flex items-center justify-center text-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105 animate-slow-zoom"
        style={{
          backgroundImage: "url('/Beranda.png')", // pastikan gambar ada di /public/Beranda.png
        }}>
        </div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80"></div>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: "easeOut" }} className="relative z-10 px-6 text-white max-w-3xl">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1 }} className="text-3xl md:text-5xl lg:text-6xl font-bold leading-snug drop-shadow-md">
          <span className="text-white">Jamu Premium Dengan</span> <br />
          <span className="text-white">Bahan Alami Tanpa Pengawet</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1 }} className="text-base md:text-lg text-stone-200 mt-4 font-light">
          Rasakan khasiat alami dari warisan herbal Indonesia untuk hidup lebih sehat setiap hari.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }} className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a href="#produk" className="bg-amber-600 hover:bg-amber-700 text-white px-7 py-3 rounded-full font-semibold text-sm md:text-base shadow-lg hover:shadow-amber-400/30 transition-all duration-300 hover:scale-105">
            Lihat Produk</a>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/90 text-stone-900 px-7 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-white hover:scale-105 transition-all duration-300 shadow-md">Hubungi Kami</a>
        </motion.div>
      </motion.div>
      <motion.a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 120 }}
        className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-transform hover:scale-110 z-50"><MessageCircle size={28} />
      </motion.a>
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute bg-white/10 rounded-full"
            style={{
              width: Math.random() * 6 + 2 + "px",
              height: Math.random() * 6 + 2 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </section>
  );
}
