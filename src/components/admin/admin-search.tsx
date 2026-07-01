'use client';

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  selectOptions?: { label: string; value: string }[];
  selectValue?: string;
  onSelectChange?: (value: string) => void;
  selectPlaceholder?: string;
};

export default function AdminSearch({
  value,
  onChange,
  placeholder = 'Cari...',
  selectOptions,
  selectValue,
  onSelectChange,
  selectPlaceholder = 'Semua',
}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-11 w-full rounded-full border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-700 shadow-xs outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100 dark:border-gray-700 dark:bg-dark-primary dark:text-white dark:focus:border-primary-400 dark:focus:ring-primary-500/20"
        />
      </div>
      {selectOptions && (
        <select
          value={selectValue || ''}
          onChange={(e) => onSelectChange?.(e.target.value)}
          className="h-11 rounded-full border border-gray-200 bg-white px-5 text-sm text-gray-700 shadow-xs outline-none focus:border-primary-500 dark:border-gray-700 dark:bg-dark-primary dark:text-white"
        >
          <option value="">{selectPlaceholder}</option>
          {selectOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      )}
    </div>
  );
}
