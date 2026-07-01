'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import AdminTable from '@/components/admin/admin-table';
import AdminSearch from '@/components/admin/admin-search';

type Document = {
  id_document?: number | string;
  id?: number | string;
  title?: string;
  id_category?: number | string;
  file_name?: string;
  file_path?: string;
  uploaded_by?: number | string;
  created_at?: string;
  // joined fields from backend (optional):
  category_name?: string;
};

type Category = {
  id_category: number;
  name: string;
};

export default function DaftarPeraturanPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [docsRes, catsRes] = await Promise.allSettled([
          fetch('/api/admin/documents', { cache: 'no-store', credentials: 'include' }),
          fetch('/api/admin/categories', { cache: 'no-store', credentials: 'include' }),
        ]);

        if (docsRes.status === 'fulfilled' && docsRes.value.ok) {
          const data = await docsRes.value.json();
          const arr = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
          setDocuments(arr);
        }

        if (catsRes.status === 'fulfilled' && catsRes.value.ok) {
          const data = await catsRes.value.json();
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

  function getCategoryName(idCat?: number | string): string {
    if (!idCat) return '';
    const found = categories.find((c) => String(c.id_category) === String(idCat));
    return found?.name || '';
  }

  async function handleDelete(id: string | number) {
    if (!confirm('Yakin ingin menghapus peraturan ini?')) return;
    try {
      const res = await fetch(`/api/admin/documents/${id}`, { method: 'DELETE', credentials: 'include' });
      if (res.ok) {
        toast.success('Peraturan berhasil dihapus');
        setDocuments((prev) => prev.filter((d) => String(d.id_document ?? d.id) !== String(id)));
      } else {
        toast.error('Gagal menghapus peraturan');
      }
    } catch {
      toast.error('Terjadi kesalahan');
    }
  }

  const filtered = documents.filter((d) => {
    const title = (d.title || '').toLowerCase();
    const cat = (d.category_name || getCategoryName(d.id_category)).toLowerCase();
    const matchSearch = !search || title.includes(search.toLowerCase());
    const matchCat = !filterCategory || cat === filterCategory.toLowerCase();
    return matchSearch && matchCat;
  });

  const columns = [
    {
      header: 'Judul',
      render: (d: Document) => (
        <div>
          <p className="font-medium text-gray-800 dark:text-white line-clamp-2">{d.title || '-'}</p>
          {d.file_name && (
            <p className="mt-1 text-xs text-gray-400 line-clamp-1">{d.file_name}</p>
          )}
        </div>
      ),
    },
    {
      header: 'Kategori',
      render: (d: Document) => {
        const catName = d.category_name || getCategoryName(d.id_category);
        return (
          <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600 dark:bg-primary-500/10 dark:text-primary-400">
            {catName || '-'}
          </span>
        );
      },
      className: 'w-36',
    },
    {
      header: 'Tanggal',
      render: (d: Document) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {d.created_at ? new Date(d.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}
        </span>
      ),
      className: 'w-36',
    },
    {
      header: 'Aksi',
      render: (d: Document) => {
        const id = d.id_document ?? d.id;
        return (
          <div className="flex items-center gap-2">
            <Link
              href={`/admin/peraturan/${id}`}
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

  const categoryOptions = categories.map((c) => ({ label: c.name, value: c.name }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">Peraturan</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">Daftar Peraturan</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Kelola semua peraturan yang tersedia di sistem chatbot.
          </p>
        </div>
        <Link
          href="/admin/peraturan/tambah"
          className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Tambah Peraturan
        </Link>
      </div>

      <AdminSearch
        value={search}
        onChange={setSearch}
        placeholder="Cari peraturan..."
        selectOptions={categoryOptions}
        selectValue={filterCategory}
        onSelectChange={setFilterCategory}
        selectPlaceholder="Semua Kategori"
      />

      <AdminTable
        columns={columns}
        data={filtered}
        keyExtractor={(d) => String(d.id_document ?? d.id ?? Math.random())}
        loading={loading}
        emptyText="Belum ada peraturan terdaftar"
      />
    </div>
  );
}
