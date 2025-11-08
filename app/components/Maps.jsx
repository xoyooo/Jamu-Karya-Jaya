"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Maps() {
  return (
    <section id="lokasi" className="py-20 bg-gradient-to-b from-amber-50 to-[#fffaf5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">

        <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-12">
          Temukan Kami
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full h-[400px] sm:h-[450px] md:h-[500px] bg-stone-200 rounded-2xl overflow-hidden shadow-xl border border-amber-100"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3185.321693978749!2d99.1445!3d3.3463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30323b43088a913f%3A0x6a28497f20d6b88a!2sTebing%20Tinggi%2C%20Kota%20Tebing%20Tinggi%2C%20Sumatera%20Utara!5e0!3m2!1sid!2sid!4v1731099999999"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          ></iframe>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          <div className="group bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-md border border-amber-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-amber-100 rounded-full group-hover:bg-amber-200 transition">
                <MapPin className="text-amber-700 w-5 h-5" />
              </div>
            </div>
            <h3 className="font-semibold text-stone-900 mb-2 text-lg">Alamat</h3>
            <p className="text-stone-700 text-sm">Jl. Mesjid No.Lk.4, Karya Jaya, Kec. Rambutan, Kota Tebing Tinggi, Sumatera Utara</p>
          </div>
          <div className="group bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-md border border-amber-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-amber-100 rounded-full group-hover:bg-amber-200 transition">
                <Phone className="text-amber-700 w-5 h-5" />
              </div>
            </div>
            <h3 className="font-semibold text-stone-900 mb-2 text-lg">Telepon</h3>
            <p className="text-stone-700 text-sm">
              <a href="tel:+6281234567890" className="text-amber-700 hover:text-amber-800 font-medium transition">+62 812-3456-7890</a>
            </p>
          </div>
          <div className="group bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-md border border-amber-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
            <div className="flex justify-center mb-3">
              <div className="p-3 bg-amber-100 rounded-full group-hover:bg-amber-200 transition">
                <Mail className="text-amber-700 w-5 h-5" />
              </div>
            </div>
            <h3 className="font-semibold text-stone-900 mb-2 text-lg">Email</h3>
            <p className="text-stone-700 text-sm">
              <a href="mailto:info@jamukaryajaya.com" className="text-amber-700 hover:text-amber-800 font-medium transition">
                info@jamukaryajaya.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
