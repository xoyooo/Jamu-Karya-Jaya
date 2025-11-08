"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "beranda", label: "Beranda" },
    { id: "tentang", label: "Tentang" },
    { id: "produk", label: "Produk" },
    { id: "lokasi", label: "Tempat" },
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 backdrop-blur-md ${isScrolled ? "bg-stone-900/95 shadow-lg border-b border-amber-800/40" : "bg-stone-900/70 border-b border-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        <motion.a href="#beranda" whileHover={{ scale: 1.05, rotate: -2 }} transition={{ type: "spring", stiffness: 300 }} className="flex items-center gap-2">
          <Leaf className="text-amber-500 w-5 h-5" />
          <h1 className="text-white font-semibold text-base sm:text-lg tracking-wide">Jamu Karya Jaya</h1>
        </motion.a>

        <nav className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <motion.a key={item.id} href={`#${item.id}`} className="relative text-stone-300 hover:text-amber-400 text-sm font-medium tracking-wide transition" whileHover={{ scale: 1.05 }}>
              {item.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-amber-500 transition-all duration-300 hover:w-full"></span>
            </motion.a>
          ))}
        </nav>

        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(!isOpen)} className="md:hidden text-stone-300 hover:text-amber-400 transition" aria-label="Toggle Menu">
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="md:hidden bg-stone-900/95 border-t border-stone-800 shadow-xl backdrop-blur-lg">
            <ul className="flex flex-col items-center py-5 space-y-4">
              {navItems.map((item, index) => (
                <motion.li key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                  <a href={`#${item.id}`} onClick={() => setIsOpen(false)} className="block text-stone-300 hover:text-amber-400 transition text-base font-medium">
                    {item.label}
                  </a>
                </motion.li>
              ))}

              <motion.li initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  onClick={() => setIsOpen(false)}
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                  Hubungi Kami
                </a>
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
