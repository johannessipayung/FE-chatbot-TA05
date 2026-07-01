import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DocumentChatButton from '@/components/admin/document-chat-button';

const API_URL = process.env.FASTAPI_WEB || process.env.FASTAPI_URL || 'https://be-web-chatbotta05-production-f7bc.up.railway.app';
const BASE_API_URL = API_URL.replace(/\/+$/, '');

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

function getDownloadHref(documentId?: number | null) {
  if (documentId == null) {
    return null;
  }

  return `${BASE_API_URL}/documents/download/${documentId}`;
}

function getPreviewHref(documentId?: number | null) {
  if (documentId == null) {
    return null;
  }

  return `${BASE_API_URL}/documents/preview/${documentId}`;
}

async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${BASE_API_URL}/categories`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
  } catch {
    return [];
  }
}

async function getDocumentsByCategory(categoryId: string): Promise<DocumentItem[]> {
  try {
    const response = await fetch(`${BASE_API_URL}/documents/category/${categoryId}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
  } catch {
    return [];
  }
}

async function getDocumentDetail(categoryId: string, documentId: string) {
  const categories = await getCategories();
  const category = categories.find((item) => String(item.id_category) === categoryId);
  const documents = await getDocumentsByCategory(categoryId);
  const document = documents.find((item) => String(item.id_document) === documentId);

  return { category, document };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string; documentId: string }>;
}): Promise<Metadata> {
  const { categoryId, documentId } = await params;
  const { category, document } = await getDocumentDetail(categoryId, documentId);

  return {
    title: document
      ? `${document.title} | ${category?.name || 'Detail Peraturan'}`
      : 'Detail Peraturan',
  };
}

export default async function DocumentDetailPage({
  params,
}: {
  params: Promise<{ categoryId: string; documentId: string }>;
}) {
  const { categoryId, documentId } = await params;
  const { category, document } = await getDocumentDetail(categoryId, documentId);

  if (!document) {
    notFound();
  }

  const previewHref = getPreviewHref(document.id_document);
  const downloadHref = getDownloadHref(document.id_document);

  const ChevronIcon = () => (
    <svg className="h-4 w-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );

  return (
    <section className="py-14 bg-gray-50 dark:bg-[#171f2e]">
      <div className="wrapper">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/" className="transition hover:text-primary-600 dark:hover:text-primary-300">
              Beranda
            </Link>
            <ChevronIcon />
            <Link href="/pricing" className="transition hover:text-primary-600 dark:hover:text-primary-300">
              Daftar Peraturan
            </Link>
            <ChevronIcon />
            <Link
              href={`/pricing/${categoryId}`}
              className="transition hover:text-primary-600 dark:hover:text-primary-300"
            >
              {category?.name || 'Kategori'}
            </Link>
            <ChevronIcon />
            <span className="font-medium text-gray-700 dark:text-gray-200 truncate max-w-[200px]">
              {document.title}
            </span>
          </nav>

          {/* Header Card */}
          <div className="rounded-[28px] border border-white/70 bg-gradient-to-r from-primary-50 to-blue-50 p-8 shadow-sm dark:border-gray-800/70 dark:from-dark-primary/90 dark:to-dark-primary/70">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-500 text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                  <path d="M6 2h9l5 5v15H6z" />
                  <path d="M14 2v6h6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
                  Detail Peraturan
                </p>
                <h1 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white/90 md:text-3xl">
                  {document.title}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/pricing/${categoryId}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-600 dark:text-primary-300 hover:bg-primary-500/20 transition"
                  >
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    {category?.name || 'Kategori'}
                  </Link>
                  {document.created_at && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(document.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            {/* Main Content */}
            <div className="space-y-6">
              {/* Description */}
              <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </span>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Deskripsi Peraturan
                  </h2>
                </div>

                <div className="mt-5">
                  {document.description ? (
                    <p className="text-sm leading-7 text-gray-700 dark:text-gray-300">
                      {document.description}
                    </p>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-8 text-center dark:border-gray-700 dark:bg-white/5">
                      <svg className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Tidak ada deskripsi untuk peraturan ini.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Metadata */}
              <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Informasi Dokumen
                  </h2>
                </div>

                <div className="mt-5 space-y-0">
                  {[
                    { label: 'ID Dokumen', value: String(document.id_document) },
                    { label: 'Judul', value: document.title },
                    { label: 'Kategori', value: category?.name || '-' },
                    { label: 'Nama File', value: document.file_name || '-' },
                    { label: 'Tanggal Unggah', value: document.created_at ? new Date(document.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-' },
                  ].map((item, idx) => (
                    <div
                      key={item.label}
                      className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-3.5 rounded-xl ${
                        idx % 2 === 0 ? 'bg-gray-50 dark:bg-white/5' : ''
                      }`}
                    >
                      <span className="w-36 shrink-0 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {item.label}
                      </span>
                      <span className="text-sm text-gray-800 dark:text-gray-200">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              {/* File Actions */}
              <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-500">
                    <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </span>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Aksi Dokumen
                  </h2>
                </div>

                <div className="mt-5 space-y-2.5">
                  {previewHref ? (
                    <a
                      href={previewHref}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-xs font-semibold text-gray-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-600 dark:border-gray-800 dark:bg-white/5 dark:text-gray-300 dark:hover:border-primary-500/30 dark:hover:bg-primary-500/10 dark:hover:text-primary-400"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white dark:bg-dark-secondary shadow-sm">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </span>
                      <span className="flex-1">Preview Dokumen</span>
                      <svg className="h-3.5 w-3.5 text-gray-400 group-hover:text-primary-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ) : null}

                  {downloadHref ? (
                    <a
                      href={downloadHref}
                      className="group flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-blue-500 px-3 py-2.5 text-xs font-semibold text-white transition hover:from-primary-600 hover:to-blue-600 hover:shadow-lg"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </span>
                      <span className="flex-1">Download</span>
                      <svg className="h-3.5 w-3.5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  ) : null}

                  <DocumentChatButton documentId={documentId} />
                </div>

                {document.file_name && (
                  <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-gray-50 dark:bg-white/5 px-4 py-3 border border-gray-100 dark:border-gray-800">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-500/10">
                      <svg className="h-3.5 w-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400 truncate font-medium">
                      {document.file_name}
                    </span>
                  </div>
                )}
              </div>

              {/* Back Button */}
              <Link
                href={`/pricing/${categoryId}`}
                className="flex items-center justify-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-500 dark:hover:text-primary-400"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Kembali ke kategori
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
