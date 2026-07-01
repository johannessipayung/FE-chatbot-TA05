"use client";

import Link from 'next/link';
import { CopyToClipboard } from '@/components/copy-to-clipboard';

export default function GuidePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white/90">Panduan Penggunaan Chatbot</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Cara cepat dan efektif berinteraksi dengan chatbot untuk mendapatkan jawaban yang tepat.</p>
      </header>

      <section className="grid gap-6">
        <div className="bg-blue-50 dark:bg-blue-500/10 rounded-2xl p-6 border border-blue-200 dark:border-blue-500/30">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">Catatan Penting</h2>
              <ul className="mt-2 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                <li>Chatbot hanya menerima input berupa <strong>huruf alfabet</strong> (A–Z, a–z). Angka dan simbol khusus tidak didukung.</li>
                <li>Anda dapat bertanya dalam <strong>Bahasa Indonesia</strong> maupun <strong>Bahasa Inggris</strong>.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Langkah Dasar</h2>
          <ol className="mt-4 space-y-3 list-decimal list-inside text-gray-700 dark:text-gray-300">
            <li><strong>Mulai percakapan:</strong> Klik kotak chat dan ketik pertanyaan Anda secara jelas.</li>
            <li><strong>Berikan konteks:</strong> Sertakan detail, tujuan, dan batasan bila perlu (mis. tahun, format jawaban).</li>
            <li><strong>Minta format output:</strong> Minta ringkasan, langkah-langkah, kode, atau referensi bila diperlukan.</li>
            <li><strong>Gunakan contoh:</strong> Lampirkan contoh input/format agar jawaban lebih sesuai.</li>
          </ol>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Contoh Prompt</h2>
          <div className="mt-4 grid gap-3">
            <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 dark:text-gray-300">Jelaskan perbedaan antara undang-undang dan peraturan pemerintah secara ringkas (3 poin).</pre>
                <CopyToClipboard text="Jelaskan perbedaan antara undang-undang dan peraturan pemerintah secara ringkas (3 poin)." />
              </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-start justify-between">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 dark:text-gray-300">Buat ringkasan pasal 5 UU X dalam 2 kalimat dengan bahasa yang mudah dipahami.</pre>
                <CopyToClipboard text="Buat ringkasan pasal 5 UU X dalam 2 kalimat dengan bahasa yang mudah dipahami." />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Contoh Percakapan</h2>
          <div className="mt-4 space-y-3">
            <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-gray-700">
              <p className="text-sm text-gray-700 dark:text-gray-300"><strong>Anda:</strong> Bagaimana alur pengajuan keberatan atas peraturan ini?</p>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl border border-blue-100 dark:border-blue-500/20">
              <p className="text-sm text-gray-800 dark:text-gray-300"><strong>Chatbot:</strong> Berikut langkah umum: 1) Persiapkan dokumen... (lanjutkan dengan detail singkat).</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Tips & Etika</h2>
          <ul className="mt-4 list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
            <li>Gunakan bahasa yang jelas dan singkat.</li>
            <li>Periksa ulang jawaban untuk akurasi hukum — chatbot bukan pengganti penasihat hukum.</li>
            <li>Beri feedback jika jawaban kurang tepat agar model memberikan respon lebih baik.</li>
          </ul>
        </div>

        <div className="text-center py-6">
          <Link href="/text-generator" className="inline-flex items-center px-6 py-3 gradient-btn text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300">
            Mulai Chat
          </Link>
        </div>
      </section>
    </main>
  );
}
