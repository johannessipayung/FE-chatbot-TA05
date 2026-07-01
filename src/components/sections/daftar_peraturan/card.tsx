type Regulation = {
  id?: number | string;
  title: string;
  category?: string;
  description?: string;
  date?: string;
};

type Props = {
  regulation: Regulation;
};

export function RegulationCard({ regulation }: Props) {
  return (
    <div className="bg-white dark:bg-dark-primary rounded-[20px] shadow-one p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          {regulation.title}
        </h3>
        <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-50 text-primary-500 dark:bg-primary-500/15 dark:text-primary-400">
          {regulation.category}
        </span>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {regulation.description}
      </p>
      <div className="text-xs text-gray-400 dark:text-gray-500">
        Tanggal: {regulation.date}
      </div>
    </div>
  );
}

export function RegulationCardCompact({ regulation }: Props) {
  return (
    <div className="bg-white dark:bg-dark-primary rounded-[12px] shadow-one p-4 h-full flex items-center justify-between">
      <div className="min-w-0">
        <h4 className="text-sm font-semibold text-gray-800 dark:text-white/90 truncate">
          {regulation.title}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{regulation.date}</p>
      </div>
      <span className="ml-4 px-2 py-1 text-xs font-medium rounded-full bg-primary-50 text-primary-500 dark:bg-primary-500/15 dark:text-primary-400">
        {regulation.category}
      </span>
    </div>
  );
}
