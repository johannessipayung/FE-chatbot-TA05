import Link from 'next/link';
import KategoriForm from '@/components/admin/kategori-form';

export const metadata = {
  title: 'Edit Kategori',
};

export default async function EditKategoriPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
            Kategori
          </p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            Edit Kategori
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Ubah data kategori sesuai kebutuhan.
          </p>
        </div>

        <Link
          href="/admin/kategori"
          className="inline-flex items-center justify-center rounded-full border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-primary-300 hover:text-primary-600 dark:border-gray-700 dark:text-gray-300"
        >
          Kembali ke daftar
        </Link>
      </div>

      <KategoriForm categoryId={id} />
    </div>
  );
}
