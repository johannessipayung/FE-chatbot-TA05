import { getCurrentYear } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900">
      <span className="absolute top-0 -translate-x-1/2 left-1/2">
        <svg
          width="1260"
          height="457"
          viewBox="0 0 1260 457"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_f_11105_867)">
            <circle cx="630" cy="-173.299" r="230" fill="#3B2EFF" />
          </g>
          <defs>
            <filter
              id="filter0_f_11105_867"
              x="0"
              y="-803.299"
              width="1260"
              height="1260"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="200"
                result="effect1_foregroundBlur_11105_867"
              />
            </filter>
          </defs>
        </svg>
      </span>
      <div className="relative z-10 py-16 xl:py-24">
        <div className="container px-5 mx-auto sm:px-7">
          <div className="grid gap-y-8 gap-x-6 lg:grid-cols-12">
            <div className="lg:col-span-4 xl:col-span-5">
              <div>
                <Link href="/" className="block mb-6">
                  <Image
                    src="/images/logo-white.png"
                    alt="Chatbot Peraturan Pendidikan Tinggi"
                    width={128}
                    height={32}
                  />
                </Link>
                <p className="block text-sm text-gray-400 mb-9 max-w-md">
                  Chatbot cerdas untuk mengakses informasi seputar peraturan,
                  kebijakan, dan regulasi pendidikan tinggi di Indonesia.
                  Dapatkan jawaban mudah dan cepat dengan teknologi AI.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="grid sm:grid-cols-2 gap-7">
                <div>
                  <span className="block mb-6 text-sm text-gray-400">
                    Navigasi
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Beranda
                    </Link>
                    <Link
                      href="/text-generator"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Chatbot
                    </Link>
                    <Link
                      href="/pricing"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Daftar Peraturan
                    </Link>
                    <Link
                      href="/guide"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Panduan Penggunaan
                    </Link>
                  </nav>
                </div>
                <div>
                  <span className="block mb-6 text-sm text-gray-400">
                    Akun
                  </span>
                  <nav className="flex flex-col space-y-3">
                    <Link
                      href="/signin"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Masuk
                    </Link>
                    <Link
                      href="/signup"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Daftar
                    </Link>
                    <Link
                      href="/contact"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Bantuan
                    </Link>
                    <Link
                      href="/privacy"
                      className="text-sm font-normal text-gray-400 transition hover:text-white"
                    >
                      Kebijakan Privasi
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div>
                <span className="block mb-6 text-sm text-gray-400">
                  Tetap Terhubung
                </span>
                <p className="block mb-5 text-sm text-gray-400">
                  Dapatkan informasi terbaru seputar peraturan pendidikan tinggi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="container relative z-10 px-5 mx-auto sm:px-7">
          <div className="py-5 text-center">
            <p className="text-sm text-gray-500">
              &copy; {getCurrentYear()} Chatbot Peraturan Pendidikan Tinggi - Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
