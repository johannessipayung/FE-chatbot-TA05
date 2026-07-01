'use client';

import { useEffect, useState } from 'react';
import AdminTable from '@/components/admin/admin-table';
import AdminSearch from '@/components/admin/admin-search';

type User = {
  id_user?: number | string;
  id?: number | string;
  name?: string;
  email?: string;
  role?: string;
  created_at?: string;
};

export default function PenggunaPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/users', { cache: 'no-store', credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          const arr = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
          setUsers(arr);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = users.filter((u) => {
    const name = (u.name || '').toLowerCase();
    const email = (u.email || '').toLowerCase();
    const role = (u.role || '').toLowerCase();
    return (
      !search ||
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase()) ||
      role.includes(search.toLowerCase())
    );
  });

  function formatDate(dateStr?: string) {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  }

  const columns = [
    {
      header: 'Nama',
      render: (u: User) => (
        <div>
          <p className="font-medium text-gray-800 dark:text-white">
            {u.name || '-'}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">{u.email || '-'}</p>
        </div>
      ),
    },
    {
      header: 'Role',
      render: (u: User) => {
        const role = (u.role || 'user').toLowerCase();
        const isAdmin = role === 'admin';
        return (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              isAdmin
                ? 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
            }`}
          >
            {isAdmin ? 'Admin' : 'Pengguna'}
          </span>
        );
      },
      className: 'w-28',
    },
    {
      header: 'Tanggal Daftar',
      render: (u: User) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(u.created_at)}
        </span>
      ),
      className: 'w-40',
    },
  ];

  const totalAdmin = users.filter(
    (u) => (u.role || 'user').toLowerCase() === 'admin'
  ).length;
  const totalUser = users.length - totalAdmin;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
          Pengguna
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          Daftar Pengguna
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Pantau semua pengguna yang terdaftar di sistem.
        </p>
      </div>

      {/* Stats summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/60 bg-white/90 p-5 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Pengguna</p>
          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {loading ? '...' : users.length}
          </p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/90 p-5 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
          <p className="text-sm text-gray-500 dark:text-gray-400">Admin</p>
          <p className="mt-1 text-2xl font-bold text-primary-600 dark:text-primary-400">
            {loading ? '...' : totalAdmin}
          </p>
        </div>
        <div className="rounded-2xl border border-white/60 bg-white/90 p-5 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
          <p className="text-sm text-gray-500 dark:text-gray-400">Pengguna Biasa</p>
          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {loading ? '...' : totalUser}
          </p>
        </div>
      </div>

      <AdminSearch
        value={search}
        onChange={setSearch}
        placeholder="Cari nama, email, atau role..."
      />

      <AdminTable
        columns={columns}
        data={filtered}
        keyExtractor={(u) => String(u.id_user ?? u.id ?? Math.random())}
        loading={loading}
        emptyText="Belum ada pengguna terdaftar"
      />
    </div>
  );
}
