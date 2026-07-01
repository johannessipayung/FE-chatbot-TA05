'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import AdminTable from '@/components/admin/admin-table';
import AdminSearch from '@/components/admin/admin-search';

type Category = {
  id_category?: number | string;
  id?: number | string;
  name?: string;
  description?: string | null;
  created_at?: string;
};

export default function DaftarKategoriPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/categories', { cache: 'no-store', credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          const arr = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
          setCategories(arr);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleDelete(id: string | number) {
    if (!confirm('Yakin ingin menghapus kategori ini?')) return;
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: 'DELETE', credentials: 'include' });
      if (res.ok) {
        toast.success('Kategori berhasil dihapus');
        setCategories((prev) =>
          prev.filter((c) => String(c.id_category ?? c.id) !== String(id))
        );
      } else {
        toast.error('Gagal menghapus kategori');
      }
    } catch {
      toast.error('Terjadi kesalahan');
    }
  }

  const filtered = categories.filter((c) => {
    const name = (c.name || '').toLowerCase();
    const desc = (c.description || '').toLowerCase();
    return (
      !search ||
      name.includes(search.toLowerCase()) ||
      desc.includes(search.toLowerCase())
    );
  });

  const columns = [
    {
      header: 'Nama',
      render: (c: Category) => (
        <p className="font-medium text-gray-800 dark:text-white">
          {c.name || '-'}
        </p>
      ),
    },
    {
      header: 'Deskripsi',
      render: (c: Category) => (
        <span className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
          {c.description || '-'}
        </span>
      ),
      className: 'max-w-xs',
    },
    {
      header: 'Aksi',
      render: (c: Category) => {
        const id = c.id_category ?? c.id;
        return (
          <div className="flex items-center gap-2">
            <Link
              href={`/admin/kategori/${id}`}
              className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
            >
              Edit
            </Link>
            <button
              onClick={() => handleDelete(id!)}
              className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
            >
              Hapus
            </button>
          </div>
        );
      },
      className: 'w-36',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
            Kategori
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            Daftar Kategori
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Kelola kategori untuk mengelompokkan peraturan.
          </p>
        </div>
        <Link
          href="/admin/kategori/tambah"
          className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Kategori
        </Link>
      </div>

      <AdminSearch
        value={search}
        onChange={setSearch}
        placeholder="Cari kategori..."
      />

      <AdminTable
        columns={columns}
        data={filtered}
        keyExtractor={(c) => String(c.id_category ?? c.id ?? Math.random())}
        loading={loading}
        emptyText="Belum ada kategori terdaftar"
      />
    </div>
  );
}
