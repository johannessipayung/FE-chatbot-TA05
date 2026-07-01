'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useAuth } from '@/context/AuthContext';

const navigation = [
  {
    href: '/admin/dashboard',
    label: 'Dashboard',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    href: '/admin/peraturan',
    label: 'Daftar Peraturan',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    href: '/admin/kategori',
    label: 'Daftar Kategori',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
  },
  {
    href: '/admin/pengguna',
    label: 'Pengguna',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    href: '/admin/chat',
    label: 'Riwayat Chat',
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

const pageTitles: Record<string, string> = {
  '/admin': 'Dashboard operasional peraturan',
  '/admin/dashboard': 'Dashboard operasional peraturan',
  '/admin/peraturan': 'Kelola daftar peraturan',
  '/admin/peraturan/tambah': 'Tambah peraturan baru',
  '/admin/kategori': 'Kelola kategori peraturan',
  '/admin/kategori/tambah': 'Tambah kategori baru',
  '/admin/pengguna': 'Daftar pengguna terdaftar',
  '/admin/chat': 'Pantau riwayat percakapan',
};


function getPageTitle(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  // Edit pages: /admin/peraturan/[id] or /admin/kategori/[id]
  if (/^\/admin\/peraturan\/[^/]+$/.test(pathname) && pathname !== '/admin/peraturan/tambah') return 'Edit peraturan';
  if (/^\/admin\/kategori\/[^/]+$/.test(pathname) && pathname !== '/admin/kategori/tambah') return 'Edit kategori';
  for (const [key, title] of Object.entries(pageTitles)) {
    if (pathname.startsWith(key + '/')) return title;
  }
  return 'Panel administrasi';
}

function isActive(pathname: string, href: string) {
  if (href === '/admin/dashboard') return pathname === '/admin/dashboard' || pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminShell({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  async function handleLogout() {
    await logout();
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(114,92,255,0.14),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(78,110,255,0.12),_transparent_28%)] bg-gray-50 text-gray-900 dark:bg-dark-secondary dark:text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:grid lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <aside className="border-b border-white/40 bg-white/90 px-5 py-6 backdrop-blur-lg dark:border-gray-800/70 dark:bg-dark-primary/90 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:border-white/50 lg:px-6 lg:py-7">
          <div className="flex h-full flex-col">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-500">
                  Admin Board
                </p>
                <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  Pengelolaan Aturan
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300"
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Kunjungi Situs
                </Link>
              </div>
            </div>

            <nav className="mt-8 flex-1 space-y-1.5">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      'flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition',
                      active
                        ? 'border-primary-300 bg-primary-50 text-primary-600 shadow-sm dark:border-primary-500/50 dark:bg-primary-500/10 dark:text-primary-300'
                        : 'border-transparent bg-gray-50 text-gray-600 hover:border-gray-200 hover:bg-white dark:bg-dark-secondary dark:text-gray-300 dark:hover:border-gray-700 dark:hover:bg-dark-primary',
                    ].join(' ')}
                  >
                    <span className={active ? 'text-primary-500' : 'text-gray-400 dark:text-gray-500'}>
                      {item.icon}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-primary-500" />}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-red-500 transition hover:border-red-200 hover:bg-red-50 dark:hover:border-red-500/30 dark:hover:bg-red-500/10"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Keluar
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-white/50 bg-white/70 px-5 py-4 backdrop-blur dark:border-gray-800/70 dark:bg-dark-primary/75 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Panel administrasi</p>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {getPageTitle(pathname)}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm dark:border-gray-700 dark:bg-dark-secondary">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-sm font-semibold text-gray-800 dark:text-white leading-none">{user?.name || 'Admin'}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{user?.role === 'admin' ? 'Administrator' : user?.role || 'User'}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
