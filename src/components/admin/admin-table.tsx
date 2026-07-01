type Column<T> = {
  header: string;
  render: (item: T) => React.ReactNode;
  className?: string;
};

type Props<T> = {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  emptyText?: string;
  loading?: boolean;
};

export default function AdminTable<T>({
  columns,
  data,
  keyExtractor,
  emptyText = 'Belum ada data',
  loading,
}: Props<T>) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-white/60 bg-white/90 p-8 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white/70 p-12 text-center dark:border-gray-800 dark:bg-dark-primary/70">
        <svg className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-2.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/60 bg-white/90 shadow-sm dark:border-gray-800/70 dark:bg-dark-primary/90">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-100 bg-gray-50/80 dark:border-gray-800 dark:bg-gray-900/50">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className={`px-5 py-3.5 font-semibold text-gray-600 dark:text-gray-300 ${col.className || ''}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
            {data.map((item) => (
              <tr key={keyExtractor(item)} className="transition hover:bg-gray-50/50 dark:hover:bg-white/[0.02]">
                {columns.map((col, i) => (
                  <td key={i} className={`px-5 py-4 text-gray-700 dark:text-gray-300 ${col.className || ''}`}>
                    {col.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
