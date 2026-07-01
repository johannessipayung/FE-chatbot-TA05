import Link from 'next/link';
import HeroLogos from '../hero-logos';
import { Subheading } from './subheading';

export default function HeroSection() {
  return (
    <section className="pt-16 relative overflow-hidden bg-[#0f172a] dark:bg-[#0f172a]">
      {/* Background image */}
      <div className="hero-glow-bg pointer-events-none absolute inset-0 z-0"></div>
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 z-[1] bg-black/50"></div>
      
      {/* Content */}
      <div className="max-w-[120rem] mx-auto relative z-10">
        <div className="wrapper">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center pb-16">
              <Subheading text="Chatbot Peraturan Pendidikan Tinggi" />

              <h1 className="text-white mx-auto font-bold mb-4 text-4xl sm:text-[50px] sm:leading-[64px] max-w-[700px]">
                Akses Cepat Kebijakan dan Regulasi Pendidikan Tinggi
              </h1>
              <p className="max-w-[537px] text-center mx-auto text-gray-300 text-base">
                Temukan jawaban atas aturan kampus, standar akademik, dan tata
                kelola pendidikan tinggi dengan mudah dan cepat.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/text-generator"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-blue-500 hover:bg-blue-600 rounded-full text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Mulai Chat Sekarang
                </Link>
                <Link
                  href="/guide"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-gray-500 text-gray-200 font-semibold text-base hover:bg-white/10 transition-all duration-300"
                >
                  Panduan Penggunaan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HeroLogos />
    </section>
  );
}
