'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { InputGroup } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/inputs/textarea';

type Props = {
  categoryId?: string;
};

export default function KategoriForm({ categoryId }: Props) {
  const router = useRouter();
  const isEdit = Boolean(categoryId);

  const [form, setForm] = useState({
    nama: '',
    deskripsi: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [loadingCat, setLoadingCat] = useState(isEdit);

  // Load category for edit mode
  useEffect(() => {
    if (!categoryId) return;
    let mounted = true;
    async function load() {
      try {
        setLoadingCat(true);
        const res = await fetch(`/api/admin/categories/${categoryId}`, { cache: 'no-store', credentials: 'include' });
        if (!res.ok) throw new Error();
        const cat = await res.json();
        if (mounted) {
          setForm({
            nama: cat.name || '',
            deskripsi: cat.description || '',
          });
        }
      } catch {
        if (mounted) toast.error('Gagal memuat data kategori');
      } finally {
        if (mounted) setLoadingCat(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [categoryId]);

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    try {
      const payload = {
        name: form.nama,
        description: form.deskripsi,
      };

      const url = isEdit
        ? `/api/admin/categories/${categoryId}`
        : '/api/admin/categories';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error || 'Gagal menyimpan');
      }

      toast.success(isEdit ? 'Kategori berhasil diperbarui' : 'Kategori berhasil ditambahkan');
      router.push('/admin/kategori');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingCat) {
    return (
      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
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
    <form onSubmit={handleSubmit} className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <section className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90 sm:p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
            Form kategori
          </p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {isEdit ? 'Edit kategori' : 'Tambah kategori baru'}
          </h3>
          <p className="mt-2 text-sm leading-7 text-gray-500 dark:text-gray-400">
            {isEdit
              ? 'Ubah data kategori sesuai kebutuhan.'
              : 'Isi data kategori sesuai kebutuhan pengelolaan peraturan.'}
          </p>
        </div>

        <div className="mt-8 grid gap-5">
          <InputGroup
            label="Nama kategori"
            placeholder="Nama kategori"
            value={form.nama}
            onChange={(e) => updateField('nama', e.currentTarget.value)}
          />
        </div>

        <div className="mt-5">
          <Label>Deskripsi kategori</Label>
          <Textarea
            rows={7}
            placeholder="Deskripsi kategori"
            value={form.deskripsi}
            onChange={(e) => updateField('deskripsi', e.currentTarget.value)}
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60 dark:bg-white dark:text-gray-900"
          >
            {submitting ? 'Menyimpan...' : isEdit ? 'Perbarui kategori' : 'Simpan kategori'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/kategori')}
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
            <li>- <strong>Nama:</strong> Nama kategori yang jelas dan deskriptif</li>
            <li>- <strong>Deskripsi:</strong> Penjelasan singkat fungsi kategori</li>
          </ul>
        </section>
      </aside>
    </form>
  );
}
