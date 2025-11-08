"use client";

import { Star } from "lucide-react";
import { useState } from "react";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Jamu Kunyit Asam",
      description: "Segar, alami, dan menambah daya tahan tubuh.",
      price: "Rp 25.000",
      rating: 4.8,
      image: "/product2.png",
    },
    {
      id: 2,
      name: "Jamu Beras Kencur",
      description: "Menghangatkan tubuh dan meningkatkan stamina.",
      price: "Rp 25.000",
      rating: 4.9,
      image: "/product2.png",
    },
    {
      id: 3,
      name: "Jamu Temulawak",
      description: "Baik untuk pencernaan dan menambah nafsu makan.",
      price: "Rp 25.000",
      rating: 4.7,
      image: "/product2.png",
    },
    {
      id: 4,
      name: "Jamu Sinom",
      description: "Paduan rasa asam manis segar untuk energi harian.",
      price: "Rp 25.000",
      rating: 4.6,
      image: "/product2.png",
    },
  ];

  return (
    <section
      id="produk"
      className="py-16 bg-[#fffaf5] scroll-smooth"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-amber-900">
          Produk Kami
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide scroll-smooth">
          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-[280px] sm:min-w-[320px] md:min-w-[360px] flex-shrink-0 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 ease-out transform hover:-translate-y-1 snap-center">
              <div className="relative w-full h-48 overflow-hidden rounded-t-2xl">
                <img src={product.image}
                     alt={product.name}
                     className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-110"/>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: Math.floor(product.rating) }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-amber-400 text-amber-400"/>
                    ) 
                    )}
                  <span className="text-xs text-stone-500 ml-1">
                    {product.rating}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-stone-900 mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-stone-600 mb-3 line-clamp-2">
                  {product.description}</p>

                <div className="flex justify-between items-center">
                  <p className="text-amber-800 font-bold">{product.price}</p>
                  <button className="bg-amber-700 text-white text-sm px-4 py-2 rounded-full hover:bg-amber-800 transition-all duration-300">
                    Pesan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
