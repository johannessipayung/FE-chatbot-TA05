'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

type Category = {
  id_category: number;
  name: string;
  description?: string | null;
  created_at?: string | null;
};

type DocumentItem = {
  id_document: number;
  title: string;
  file_name?: string | null;
  file_path?: string | null;
  uploaded_by?: number | null;
  id_category: number;
  created_at?: string | null;
  description?: string | null;
};

export default function RegulationsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [docSearchQuery, setDocSearchQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('/api/categories', { cache: 'no-store' });
        const docResponse = await fetch('/api/documents', { cache: 'no-store' });

        if (!response.ok) {
          throw new Error('Gagal mengambil kategori');
        }

        const data = await response.json();
        const items = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];

        const docData = await docResponse.json();
        const docItems = Array.isArray(docData) ? docData : Array.isArray(docData?.data) ? docData.data : [];

        if (isMounted) {
          setCategories(items);
          setDocuments(docItems);
        }
      } catch {
        if (isMounted) {
          setError('Kategori belum bisa dimuat dari server.');
          setCategories([]);
          setDocuments([]);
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

  const filteredCategories = useMemo(() => {
    if (!searchQuery) return categories;

    const keyword = searchQuery.toLowerCase();

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(keyword) ||
        (category.description || '').toLowerCase().includes(keyword)
    );
  }, [categories, searchQuery]);

  const filteredDocuments = useMemo(() => {
    if (!docSearchQuery) return documents;

    const keyword = docSearchQuery.toLowerCase();
    return documents.filter(
      (doc) =>
        doc.title.toLowerCase().includes(keyword) ||
        (doc.description || '').toLowerCase().includes(keyword) ||
        (doc.file_name || '').toLowerCase().includes(keyword)
    );
  }, [documents, docSearchQuery]);

  function getCategoryName(idCategory: number) {
    return categories.find((c) => c.id_category === idCategory)?.name || '-';
  }

  return (
    <section className="py-14 md: bg-gray-50 dark:bg-[#171f2e] dark:bg-linear-180 dark:from-white/3 dark:from-[45.56%] dark:to-white/0">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 text-3xl dark:text-white/90 md:text-title-lg">
            Daftar Peraturan
          </h2>
          <p className="max-w-xl mx-auto leading-6 text-gray-500 dark:text-gray-400">
            Temukan peraturan dan kebijakan terkait penggunaan platform ini.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <input
            type="text"
            placeholder="Cari kategori..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-dark-primary dark:border-gray-600 dark:text-white"
          />
        </div>

        {loading && (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            Memuat kategori dari server...
          </div>
        )}

        {!loading && error && (
          <div className="max-w-2xl mx-auto rounded-3xl border border-dashed border-red-200 bg-red-50 px-6 py-5 text-center text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </div>
        )}

        {!loading && !error && filteredCategories.length === 0 && (
          <div className="text-center mt-8">
            <p className="text-gray-500 dark:text-gray-400">
              Tidak ada kategori yang ditemukan untuk "{searchQuery}".
            </p>
          </div>
        )}

        {!loading && !error && filteredCategories.length > 0 && (
          <>
            <div className="grid gap-6 lg:max-w-7xl lg:mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCategories.map((category) => (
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
          </>
        )}

        {/* All Documents Section */}
        {!loading && !error && documents.length > 0 && (
          <div className="mt-16 lg:max-w-7xl lg:mx-auto">
            <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Semua Peraturan
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {filteredDocuments.length} dokumen ditemukan
                  </p>
                </div>
                <div className="relative">
                  <svg
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Cari peraturan..."
                    value={docSearchQuery}
                    onChange={(e) => setDocSearchQuery(e.target.value)}
                    className="w-full sm:w-72 rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 dark:border-gray-700 dark:bg-dark-secondary dark:text-white dark:placeholder:text-gray-500"
                  />
                  {docSearchQuery && (
                    <button
                      onClick={() => setDocSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                {filteredDocuments.length > 0 ? (
                  filteredDocuments.map((doc) => (
                    <div
                      key={doc.id_document}
                      className="group rounded-[24px] border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-white/5 transition-all hover:border-primary-200 hover:shadow-md dark:hover:border-primary-500/30"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10">
                            <svg className="h-4.5 w-4.5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                              {doc.title}
                            </h4>
                            {doc.description && (
                              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                                {doc.description}
                              </p>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-3">
                              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                                {getCategoryName(doc.id_category)}
                              </span>
                              {doc.created_at && (
                                <span className="text-xs text-gray-400 dark:text-gray-500">
                                  {new Date(doc.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:ml-4 shrink-0">
                          <Link
                            href={`/pricing/${doc.id_category}/${doc.id_document}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600"
                          >
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            Lihat detail
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[24px] border border-dashed border-gray-200 bg-gray-50 px-6 py-12 text-center dark:border-gray-700 dark:bg-white/5">
                    <svg className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                      Tidak ditemukan peraturan dengan kata kunci &ldquo;{docSearchQuery}&rdquo;
                    </p>
                    <button
                      onClick={() => setDocSearchQuery('')}
                      className="mt-3 text-sm font-semibold text-primary-500 hover:text-primary-600"
                    >
                      Hapus pencarian
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
