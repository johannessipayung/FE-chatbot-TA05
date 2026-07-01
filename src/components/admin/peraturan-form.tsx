'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

import { InputGroup } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';

type Category = {
  id_category: number;
  name: string;
};

type Props = {
  documentId?: string;
};

export default function PeraturanForm({ documentId }: Props) {
  const router = useRouter();
  const { user } = useAuth();
  const isEdit = Boolean(documentId);

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');
  const [form, setForm] = useState({
    title: '',
    id_category: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [existingFileName, setExistingFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadingDoc, setLoadingDoc] = useState(isEdit);

  // Load categories
  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/categories', { cache: 'no-store', credentials: 'include' });
        if (!res.ok) throw new Error();
        const data = await res.json();
        const items = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
        if (mounted) setCategories(items);
      } catch {
        if (mounted) {
          setCategoriesError('Kategori gagal dimuat dari server.');
          setCategories([]);
        }
      } finally {
        if (mounted) setCategoriesLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  // Load document for edit mode
  useEffect(() => {
    if (!documentId) return;
    let mounted = true;
    async function load() {
      try {
        setLoadingDoc(true);
        const res = await fetch(`/api/admin/documents/${documentId}`, { cache: 'no-store', credentials: 'include' });
        if (!res.ok) throw new Error();
        const doc = await res.json();
        if (mounted) {
          setForm({
            title: doc.title || '',
            id_category: doc.id_category ? String(doc.id_category) : '',
          });
          if (doc.file_name) setExistingFileName(doc.file_name);
        }
      } catch {
        if (mounted) toast.error('Gagal memuat data peraturan');
      } finally {
        if (mounted) setLoadingDoc(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [documentId]);

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('id_category', form.id_category ? String(form.id_category) : '');
      formData.append('user_id', String(user?.id_user ?? 1));
      if (file) {
        formData.append('file', file);
      }

      const url = isEdit ? `/api/admin/documents/${documentId}` : '/api/admin/documents';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        body: formData,
        credentials: 'include',
      });

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error || 'Gagal menyimpan');
      }

      toast.success(isEdit ? 'Peraturan berhasil diperbarui' : 'Peraturan berhasil ditambahkan');
      router.push('/admin/peraturan');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingDoc) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[1.75rem] border border-white/60 bg-white/90 p-8 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
          <div className="space-y-5">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-12 animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
            <div className="h-12 animate-pulse rounded-full bg-gray-100 dark:bg-gray-800" />
            <div className="h-32 animate-pulse rounded-2xl bg-gray-100 dark:bg-gray-800" />
          </div>
        </section>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90 sm:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
            Form peraturan
          </p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {isEdit ? 'Edit peraturan' : 'Tambah peraturan baru'}
          </h3>
          <p className="mt-2 text-sm leading-7 text-gray-500 dark:text-gray-400">
            {isEdit ? 'Ubah data peraturan sesuai kebutuhan.' : 'Isi detail peraturan sesuai data asli yang ingin disimpan.'}
          </p>
        </div>

        <div className="mt-8 grid gap-5">
          <InputGroup
            label="Judul peraturan"
            placeholder="Judul lengkap peraturan"
            value={form.title}
            onChange={(e) => updateField('title', e.currentTarget.value)}
          />
          <div>
            <Label>Kategori</Label>
            <select
              value={form.id_category}
              onChange={(e) => updateField('id_category', e.target.value)}
              className="h-12 w-full rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-primary-300 focus:outline-0 focus:ring-3 focus:ring-primary-300/20 dark:border-gray-700 dark:bg-transparent dark:text-white/90 dark:focus:border-primary-500"
              disabled={categoriesLoading}
            >
              <option value="" disabled>
                {categoriesLoading ? 'Memuat kategori...' : 'Pilih kategori'}
              </option>
              {categories.map((c) => (
                <option key={c.id_category} value={c.id_category}>{c.name}</option>
              ))}
            </select>
            {categoriesError && <p className="mt-2 text-sm text-red-500">{categoriesError}</p>}
          </div>

          {/* File upload */}
          <div>
            <Label>File peraturan</Label>
            <div className="mt-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.json"
                onChange={(e) => {
                  const selected = e.target.files?.[0] || null;
                  setFile(selected);
                }}
                className="hidden"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-8 transition hover:border-primary-400 hover:bg-primary-50/30 dark:border-gray-700 dark:bg-dark-secondary dark:hover:border-primary-500 dark:hover:bg-primary-500/5"
              >
                <svg className="h-10 w-10 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {file ? (
                  <div className="mt-3 text-center">
                    <p className="text-sm font-medium text-primary-600 dark:text-primary-400">{file.name}</p>
                    <p className="mt-1 text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB &middot; Klik untuk ganti file</p>
                  </div>
                ) : existingFileName ? (
                  <div className="mt-3 text-center">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{existingFileName}</p>
                    <p className="mt-1 text-xs text-gray-400">File saat ini &middot; Klik untuk ganti</p>
                  </div>
                ) : (
                  <div className="mt-3 text-center">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Klik untuk pilih file
                    </p>
                    <p className="mt-1 text-xs text-gray-400">PDF atau JSON</p>
                  </div>
                )}
              </div>
              {(file || existingFileName) && (
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setExistingFileName(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="mt-2 text-xs font-medium text-red-500 hover:text-red-600"
                >
                  Hapus file
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60 dark:bg-white dark:text-gray-900"
          >
            {submitting ? 'Menyimpan...' : isEdit ? 'Perbarui peraturan' : 'Simpan peraturan'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/peraturan')}
            className="inline-flex items-center justify-center rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300"
          >
            Batal
          </button>
        </div>
      </section>

      <aside className="space-y-6">
        <section className="rounded-[1.75rem] border border-dashed border-primary-200 bg-primary-50/70 p-6 dark:border-primary-500/30 dark:bg-primary-500/10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
            Panduan pengisian
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
            <li>- <strong>Judul:</strong> Judul lengkap peraturan tanpa singkatan</li>
            <li>- <strong>Kategori:</strong> Pilih dari daftar yang tersedia</li>
            <li>- <strong>File:</strong> Upload dokumen peraturan (PDF atau JSON)</li>
          </ul>
        </section>
      </aside>
    </form>
  );
}
