"use client";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-10">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-semibold text-white mb-2">Jamu Karya Jaya</h3>
          <p>📍 Jl. Karya Kota Tebing Tinggi</p>
          <p>📞 123-456-789</p>
          <div className="flex gap-3 mt-3">
            <a href="#" className="hover:text-amber-400">
              Facebook
            </a>
            <a href="#" className="hover:text-amber-400">
              Instagram
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-2">Informasi</h4>
          <ul className="space-y-1 text-sm">
            <li>Lorem Ipsum</li>
            <li>Lorem Ipsum</li>
            <li>Lorem Ipsum</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-2">Lainnya</h4>
          <ul className="space-y-1 text-sm">
            <li>Lorem Ipsum</li>
            <li>Lorem Ipsum</li>
            <li>Lorem Ipsum</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-stone-500 mt-8 border-t border-stone-800 pt-4">&copy; 2025 Jamu Karya Jaya. Semua hak dilindungi.</div>
    </footer>
  );
}
