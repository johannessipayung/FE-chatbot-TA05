import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Konfigurasi bawaan Anda untuk gambar
  images: {
    remotePatterns: [
      {
        hostname: "avatars.githubusercontent.com",
      },
      {
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  // Mengabaikan error ESLint saat proses build di Vercel
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Mengabaikan error TypeScript saat proses build di Vercel
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;