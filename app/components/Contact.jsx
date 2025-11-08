"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    hp: "",
    layanan: "",
    pesan: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Terima kasih telah menghubungi kami!");
    setForm({ nama: "", email: "", hp: "", layanan: "", pesan: "" });
  };

  return (
    <section id="kontak" className="py-20 bg-gradient-to-b from-amber-50 to-amber-100/40">
      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Hiasan blur amber */}
        <div className="absolute -top-10 right-10 w-56 h-56 bg-amber-200/60 blur-3xl rounded-full opacity-50 pointer-events-none"></div>
        <div className="absolute -bottom-10 left-10 w-72 h-72 bg-amber-300/60 blur-3xl rounded-full opacity-40 pointer-events-none"></div>

        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center mb-10 text-amber-900">
          Hubungi Kami
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/95 backdrop-blur-sm border border-amber-100 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-8 md:p-10 max-w-8xl mx-auto">
          <div className="grid md:grid-cols-2 gap-5">
            <input
              name="nama"
              placeholder="Nama Lengkap"
              value={form.nama}
              onChange={handleChange}
              required
              className="border border-stone-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition p-3 rounded-lg w-full text-stone-800 placeholder-stone-400 bg-white shadow-sm"/>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="border border-stone-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition p-3 rounded-lg w-full text-stone-800 placeholder-stone-400 bg-white shadow-sm"/>
            <input
              name="hp"
              placeholder="Nomor HP"
              value={form.hp}
              onChange={handleChange}
              required
              className="border border-stone-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition p-3 rounded-lg w-full text-stone-800 placeholder-stone-400 bg-white shadow-sm"/>
            <select
              name="layanan"
              value={form.layanan}
              onChange={handleChange}
              required
              className="border border-stone-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition p-3 rounded-lg w-full text-stone-800 placeholder-stone-400 bg-white shadow-sm">
              <option value="">Pilih Jenis Layanan</option>
              <option value="pembelian">Pembelian Produk</option>
              <option value="kerjasama">Kerjasama</option>
              <option value="pertanyaan">Pertanyaan</option>
            </select>
          </div>

          <textarea
            name="pesan"
            rows="4"
            placeholder="Tulis pesan Anda di sini..."
            value={form.pesan}
            onChange={handleChange}
            required
            className="border border-stone-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-300 transition p-3 rounded-lg w-full text-stone-800 placeholder-stone-400 bg-white shadow-sm resize-none mt-5">
          </textarea>

          <motion.button
            whileHover={{ scale: 1.03, backgroundColor: "#92400E" }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-lg font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-300 mt-6">
            Kirim Pesan
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
