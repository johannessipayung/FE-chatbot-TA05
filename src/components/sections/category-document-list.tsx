'use client';

import { useState } from 'react';
import Link from 'next/link';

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

type Props = {
  documents: DocumentItem[];
  categoryId: string;
  apiBaseUrl: string;
};

export default function DocumentList({ documents, categoryId, apiBaseUrl }: Props) {
  const [search, setSearch] = useState('');

  const filtered = documents.filter((doc) =>
    doc.title.toLowerCase().includes(search.toLowerCase()) ||
    (doc.description?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
    (doc.file_name?.toLowerCase().includes(search.toLowerCase()) ?? false)
  );

  return (
    <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Peraturan dalam kategori ini
          </h2>
          <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">
            {filtered.length} dokumen
          </span>
        </div>

        {/* Search */}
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-72 rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20 dark:border-gray-700 dark:bg-dark-secondary dark:text-white dark:placeholder:text-gray-500"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Document List */}
      <div className="mt-6 grid gap-4">
        {filtered.length > 0 ? (
          filtered.map((document) => (
            <article
              key={document.id_document}
              className="group rounded-[24px] border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-white/5 transition-all hover:border-primary-200 hover:shadow-md dark:hover:border-primary-500/30"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-500/10">
                      <svg className="h-4 w-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {document.title}
                      </h3>
                      {document.description && (
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                          {document.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {document.created_at && (
                  <span className="shrink-0 text-xs text-gray-400 dark:text-gray-500 sm:ml-4">
                    {new Date(document.created_at).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3 pl-11">
                <Link
                  href={`/pricing/${categoryId}/${document.id_document}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-600"
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Lihat detail
                </Link>
                <a
                  href={`${apiBaseUrl}/documents/download/${document.id_document}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300"
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </a>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[24px] border border-dashed border-gray-200 bg-gray-50 px-6 py-12 text-center dark:border-gray-700 dark:bg-white/5">
            <svg className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300">
              {search
                ? `Tidak ditemukan peraturan dengan kata kunci "${search}"`
                : 'Belum ada peraturan untuk kategori ini.'}
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-3 text-sm font-semibold text-primary-500 hover:text-primary-600"
              >
                Hapus pencarian
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
