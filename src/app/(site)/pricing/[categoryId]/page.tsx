import type { Metadata } from 'next';
import Link from 'next/link';
import DocumentList from '@/components/sections/category-document-list';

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
    const response = await fetch(
      `${BASE_API_URL}/documents/category/${categoryId}`,
      {
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}): Promise<Metadata> {
  const { categoryId } = await params;
  const categories = await getCategories();
  const category = categories.find((item) => String(item.id_category) === categoryId);

  return {
    title: category ? `${category.name} | Daftar Peraturan` : 'Detail Kategori',
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const categories = await getCategories();
  const category = categories.find((item) => String(item.id_category) === categoryId);
  const documents = await getDocumentsByCategory(categoryId);

  return (
    <section className="py-14 bg-gray-50 dark:bg-[#171f2e]">
      <div className="wrapper">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/" className="transition hover:text-primary-600 dark:hover:text-primary-300">
              Beranda
            </Link>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/pricing" className="transition hover:text-primary-600 dark:hover:text-primary-300">
              Daftar Peraturan
            </Link>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="font-medium text-gray-700 dark:text-gray-200">
              {category?.name || 'Detail Kategori'}
            </span>
          </nav>

          {/* Header */}
          <div className="rounded-[28px] border border-white/70 bg-gradient-to-r from-primary-50 to-blue-50 p-8 shadow-sm dark:border-gray-800/70 dark:from-dark-primary/90 dark:to-dark-primary/70">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
              Kategori Peraturan
            </p>
            <h1 className="mt-3 text-3xl font-bold text-gray-800 dark:text-white/90 md:text-4xl">
              {category?.name || 'Kategori tidak ditemukan'}
            </h1>
            {category?.description && (
              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 dark:text-gray-400 md:text-base">
                {category.description}
              </p>
            )}
          </div>

          {/* Document List */}
          <DocumentList
            documents={documents}
            categoryId={categoryId}
            apiBaseUrl={BASE_API_URL}
          />

          {/* Back Button */}
          <div className="text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-primary-500 dark:hover:text-primary-400"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Kembali ke daftar peraturan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
