"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="tentang" className="relative py-20 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} viewport={{ once: true }} className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-amber-900">Tentang Kami</h2>
          <p className="text-stone-700 text-base leading-relaxed">
            <span className="font-semibold text-amber-800">Jamu Karya Jaya</span>
            adalah UMKM yang menghadirkan minuman kesehatan tradisional dengan kualitas premium. Kami menggunakan bahan alami pilihan tanpa pengawet, sehingga aman dikonsumsi oleh semua kalangan dan tetap menjaga khasiatnya.
          </p>
          <p className="text-stone-700 text-base leading-relaxed">
            <b className="text-amber-800">Misi kami</b> adalah melestarikan warisan jamu Nusantara dengan menggabungkan cita rasa tradisional dan inovasi modern agar tetap relevan untuk generasi masa kini.
          </p>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="mt-6 bg-white/80 backdrop-blur-md border border-amber-100 rounded-xl shadow-lg p-5">
            <p className="text-stone-800 text-sm md:text-base leading-relaxed italic">“Kami percaya bahwa jamu bukan sekadar minuman, tapi warisan budaya dan bentuk cinta terhadap kesehatan tubuh alami.”</p>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} viewport={{ once: true }} className="relative">
          <div className="absolute -top-5 -left-5 w-full h-full bg-amber-100 rounded-3xl -z-10 blur-xl opacity-40"></div>
          <motion.img
            src="/product1.png"
            alt="Tentang Kami"
            className="rounded-2xl shadow-xl w-full object-cover border border-amber-100 hover:scale-[1.02] hover:shadow-amber-300/20 transition-transform duration-500"
            whileHover={{ scale: 1.03 }}/>
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
        </motion.div>
      </div>
      
      <div className="absolute top-0 left-0 w-40 h-40 bg-amber-100 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
}
