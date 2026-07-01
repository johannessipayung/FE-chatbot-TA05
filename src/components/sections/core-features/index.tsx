'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Category = {
  id_category: number;
  name: string;
  description?: string | null;
};

export function CoreFeatures() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('/api/categories', {
          cache: 'no-store',
        });

        if (!response.ok) {
          throw new Error('Gagal mengambil kategori');
        }

        const data = await response.json();

        const items = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
          ? data.data
          : [];

        if (isMounted) {
          setCategories(items);
        }
      } catch (error) {
        console.error(error);

        if (isMounted) {
          setError('Kategori belum bisa dimuat dari server.');
          setCategories([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="py-30 bg-gray-50 dark:bg-white/1 px-5">
      <div className="max-w-[72rem] mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 font-bold text-gray-800 text-3xl dark:text-white/90 md:text-title-lg max-w-xl mx-auto">
            Peraturan Pendidikan Tinggi di Indonesia
          </h2>

          <p className="max-w-xl mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Jelajahi berbagai kategori peraturan dan kebijakan yang mengatur
           pendidikan tinggi di Indonesia.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            Memuat kategori...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="max-w-2xl mx-auto rounded-3xl border border-dashed border-red-200 bg-red-50 px-6 py-5 text-center text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && categories.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            Belum ada kategori tersedia.
          </div>
        )}

        {/* Categories */}
        {!loading && !error && categories.length > 0 && (
          <>
            <div className="grid gap-6 lg:max-w-7xl lg:mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id_category}
                href={`/pricing/${category.id_category}`}
                className="block h-full rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-[0_24px_60px_rgba(15,23,42,0.08)] dark:border-gray-800/70 dark:bg-dark-primary/90 flex flex-col justify-between"
              >
                <div className="flex flex-col gap-2 sm:items-start">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
                      Kategori
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                    {category.description && (
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-justify text-gray-500 dark:text-gray-400">
                        {category.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary-600">
                    Lihat Semua
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-600 dark:text-gray-300 dark:hover:border-primary-500 dark:hover:text-primary-400"
            >
              Lihat Lebih Banyak
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          </>
        )}
      </div>
    </section>
  );
}