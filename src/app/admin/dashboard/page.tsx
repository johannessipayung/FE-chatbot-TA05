'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import AdminStatsCard from '@/components/admin/admin-stats-card';
import AdminTable from '@/components/admin/admin-table';

type Stats = {
  totalDocuments: number;
  totalCategories: number;
  totalUsers: number;
  totalSessions: number;
};

type RecentDoc = {
  id_document?: number | string;
  id?: number | string;
  title?: string;
  id_category?: number | string;
  file_name?: string;
  created_at?: string;
  category_name?: string;
};

type Category = {
  id_category: number;
  name: string;
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({ totalDocuments: 0, totalCategories: 0, totalUsers: 0, totalSessions: 0 });
  const [recentDocs, setRecentDocs] = useState<RecentDoc[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [docsRes, catsRes, usersRes, sessionsRes] = await Promise.allSettled([
          fetch('/api/admin/documents', { cache: 'no-store', credentials: 'include' }),
          fetch('/api/admin/categories', { cache: 'no-store', credentials: 'include' }),
          fetch('/api/admin/users', { cache: 'no-store', credentials: 'include' }),
          fetch('/api/admin/sessions', { cache: 'no-store', credentials: 'include' }),
        ]);

        const normalize = (r: PromiseSettledResult<Response>) =>
          r.status === 'fulfilled' && r.value.ok ? r.value.json().catch(() => []) : Promise.resolve([]);

        const [docs, cats, users, sessions] = await Promise.all([
          normalize(docsRes),
          normalize(catsRes),
          normalize(usersRes),
          normalize(sessionsRes),
        ]);

        const docsArr = Array.isArray(docs) ? docs : Array.isArray(docs?.data) ? docs.data : [];
        const catsArr = Array.isArray(cats) ? cats : Array.isArray(cats?.data) ? cats.data : [];
        const usersArr = Array.isArray(users) ? users : Array.isArray(users?.data) ? users.data : [];
        const sessionsArr = Array.isArray(sessions) ? sessions : Array.isArray(sessions?.data) ? sessions.data : [];

        setStats({
          totalDocuments: docsArr.length,
          totalCategories: catsArr.length,
          totalUsers: usersArr.length,
          totalSessions: sessionsArr.length,
        });

        setCategories(catsArr);

        setRecentDocs(
          docsArr
            .sort((a: RecentDoc, b: RecentDoc) => {
              const da = a.created_at ? new Date(a.created_at).getTime() : 0;
              const db = b.created_at ? new Date(b.created_at).getTime() : 0;
              return db - da;
            })
            .slice(0, 5)
        );
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function getCategoryName(idCat?: number | string): string {
    if (!idCat) return '';
    const found = categories.find((c) => String(c.id_category) === String(idCat));
    return found?.name || '';
  }

  const recentColumns = [
    {
      header: 'Judul',
      render: (d: RecentDoc) => (
        <div>
          <p className="font-medium text-gray-800 dark:text-white">{d.title || '-'}</p>
          {d.file_name && (
            <p className="text-xs text-gray-400">{d.file_name}</p>
          )}
        </div>
      ),
    },
    {
      header: 'Kategori',
      render: (d: RecentDoc) => {
        const catName = d.category_name || getCategoryName(d.id_category);
        return (
          <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600 dark:bg-primary-500/10 dark:text-primary-400">
            {catName || '-'}
          </span>
        );
      },
    },
    {
      header: 'Tanggal',
      render: (d: RecentDoc) => (
        <span className="text-xs text-gray-500">
          {d.created_at ? new Date(d.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatsCard
          title="Total Peraturan"
          value={stats.totalDocuments}
          loading={loading}
          color="blue"
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
        />
        <AdminStatsCard
          title="Total Kategori"
          value={stats.totalCategories}
          loading={loading}
          color="green"
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>}
        />
        <AdminStatsCard
          title="Total Pengguna"
          value={stats.totalUsers}
          loading={loading}
          color="amber"
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
        />
        <AdminStatsCard
          title="Total Sesi Chat"
          value={stats.totalSessions}
          loading={loading}
          color="rose"
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>}
        />
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/peraturan/tambah"
          className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Tambah Peraturan
        </Link>
        <Link
          href="/admin/kategori/tambah"
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Tambah Kategori
        </Link>
      </div>

      {/* Recent documents */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Peraturan Terbaru</h3>
          <Link href="/admin/peraturan" className="text-sm font-medium text-primary-500 hover:text-primary-600">
            Lihat semua &rarr;
          </Link>
        </div>
        <AdminTable
          columns={recentColumns}
          data={recentDocs}
          keyExtractor={(d) => String(d.id_document ?? d.id ?? Math.random())}
          loading={loading}
          emptyText="Belum ada peraturan ditambahkan"
        />
      </div>
    </div>
  );
}
