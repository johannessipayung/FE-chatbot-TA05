import { LongArrowUpIcon } from '@/icons/icons';
import { useEffect, useRef } from 'react';

type PropsType = {
  onChange?: (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
  value?: string;
  disabled?: boolean;
};

export default function GeneratorInput({
  onChange,
  value,
  disabled,
}: PropsType) {
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '0';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  return (
    <div className="sticky bottom-0 inset-x-0 z-30 mt-auto">
      <div className="h-3" />

      <div
        className="bg-white dark:bg-dark-primary border border-gray-200 dark:border-gray-800 rounded-2xl shadow-lg overflow-hidden aria-disabled:opacity-70 aria-disabled:pointer-events-none"
        aria-disabled={disabled}
      >
        <div className="p-4 pb-0 pr-[calc((var(--spacing)*5)-10px)]">
          <textarea
            ref={textareaRef}
            placeholder="Ketik pertanyaan Anda..."
            value={value}
            onChange={onChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submitButtonRef.current?.click();
              }
            }}
            className="dark:text-white/90 focus:outline-0 placeholder:text-sm dark:placeholder:text-white/50 resize-none max-h-44 leading-5 w-full custom-scrollbar pb-6"
            required
            rows={1}
          />
        </div>
        <div className="flex items-center justify-between px-4 pb-3 pt-1">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Tekan Enter untuk kirim
          </p>
          <button
            type="submit"
            ref={submitButtonRef}
            className="size-9 flex bg-gradient-to-r from-primary-500 to-blue-500 transition items-center justify-center rounded-full text-white shadow-md hover:shadow-lg disabled:opacity-50 disabled:shadow-none"
            disabled={!value?.trim()}
          >
            <span className="sr-only">Kirim</span>
            <LongArrowUpIcon />
          </button>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}
