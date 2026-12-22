import { X, ShieldCheck, FileText, Globe, Code2 } from 'lucide-react';
import { useModalA11y } from '../hooks/useModalA11y';

export default function AttributionModal({ isOpen, onClose, t }) {
  const containerRef = useModalA11y(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="attribution-modal-title"
        tabIndex={-1}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-2xl ring-1 ring-slate-900/10 outline-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 id="attribution-modal-title" className="text-lg font-bold text-slate-950">
                {t?.('attributionModalTitle') || 'Open Source & Data Attributions'}
              </h2>
              <p className="text-xs font-semibold text-slate-500">
                {t?.('attributionModalSubtitle') || 'Analisis & Lisensi Penggunaan Dataset & Kode'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full bg-slate-200/70 text-slate-600 transition hover:bg-slate-300"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-700 text-sm">
          {/* Quick Summary Grid */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">1. Komersial / Publik</span>
              <p className="font-bold text-slate-900 text-sm">BOLEH (Aman)</p>
              <p className="text-[11px] text-slate-600 mt-1">Dapat digunakan gratis untuk proyek publik & bisnis komersial.</p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">2. Atribusi / Kredit</span>
              <p className="font-bold text-slate-900 text-sm">WAJIB</p>
              <p className="text-[11px] text-slate-600 mt-1">Wajib menyertakan atribusi OpenStreetMap & Wikimedia Commons.</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5">
              <span className="text-xs font-bold text-blue-800 uppercase tracking-wider block mb-1">3. Copyleft</span>
              <p className="font-bold text-slate-900 text-sm">TERBATASE / PARSIAL</p>
              <p className="text-[11px] text-slate-600 mt-1">Kode MIT bebas closed-source. Hanya data ODbL/CC BY-SA turunan yang tetap open.</p>
            </div>
          </div>

          {/* Detailed License Breakdown */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-950 text-base flex items-center gap-2">
              <Globe size={18} className="text-primary" />
              Detail Sumber Data & Lisensi Pihak Ketiga
            </h3>

            {/* OpenStreetMap */}
            <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">OpenStreetMap & Tile Layer</span>
                <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-700">ODbL</span>
              </div>
              <p className="text-xs text-slate-600">
                Peta interaktif menggunakan tile layer OpenStreetMap di bawah lisensi Open Database License (ODbL).
              </p>
              <div className="rounded-xl bg-white p-2.5 border border-slate-200 text-xs font-mono text-slate-800">
                Format Atribusi: © OpenStreetMap contributors
              </div>
            </div>

            {/* Wikimedia Commons */}
            <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Gambar & Foto Wisata (Wikimedia)</span>
                <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-700">CC BY / CC BY-SA 4.0</span>
              </div>
              <p className="text-xs text-slate-600">
                Foto destinasi dimuat secara otomatis dari Wikimedia Commons via API publik dengan penanganan lisensi Creative Commons.
              </p>
              <div className="rounded-xl bg-white p-2.5 border border-slate-200 text-xs font-mono text-slate-800">
                Format Atribusi: Foto oleh [Pencipta] via Wikimedia Commons / CC BY-SA 4.0
              </div>
            </div>

            {/* Software Libraries */}
            <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Pustaka Kode (React, Leaflet, Tailwind, Lucide)</span>
                <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-700">MIT License</span>
              </div>
              <p className="text-xs text-slate-600">
                Kerangka kerja web dan ikon berlisensi MIT. Anda bebas menggunakan, memodifikasi, dan mendistribusikan kode aplikasi ini secara publik maupun komersial.
              </p>
            </div>

            {/* Official Disclaimer Box */}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-primary" />
                <span className="font-bold text-slate-950">Pernyataan Penyangkalan (Disclaimer Resmi)</span>
              </div>
              <p className="text-xs leading-5 text-slate-700">
                Informasi destinasi, rute transportasi publik, dan perkiraan biaya disajikan <em>&quot;sebagaimana adanya&quot;</em> (as-is) untuk tujuan perencanaan perjalanan. Pengelola aplikasi tidak bertanggung jawab atas perubahan jadwal lokal, tarif, penutupan jalur, atau kondisi cuaca di lapangan. Pengunjung disarankan untuk mengonfirmasi detail secara lokal sebelum bepergian.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50 px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-primary px-5 py-2 text-xs font-bold text-white hover:bg-red-800 transition"
          >
            {t?.('microletGotIt') || 'Selesai'}
          </button>
        </div>
      </div>
    </div>
  );
}
