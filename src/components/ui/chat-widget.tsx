'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { robot } from '@/assets/homepage/core-features';

export default function ChatWidget() {
  const pathname = usePathname();

  // Don't show chat widget on auth pages
  if (pathname?.includes('/signin') || pathname?.includes('/signup')) {
    return null;
  }

  return (
    <Link
      href="/text-generator"
      aria-label="Buka chat bantuan"
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Chat bubble */}
      <span className="absolute right-full mr-3 bottom-1/2 translate-y-1/2 whitespace-nowrap rounded-xl rounded-br-sm bg-white dark:bg-dark-primary px-4 py-2 text-sm font-semibold text-gray-800 dark:text-white shadow-lg">
        Tanyakan disini!
      </span>

      {/* Button */}
      <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary-500 text-white shadow-[0_25px_50px_-20px_rgba(59,130,246,0.8)] transition hover:bg-primary-600 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900">
        <span className="relative h-10 w-10">
          <Image src={robot} alt="Robot icon" fill sizes="40px" className="object-contain" />
        </span>
      </span>
    </Link>
  );
}
