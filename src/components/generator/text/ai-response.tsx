'use client';

import ReactMarkdown from 'react-markdown';
import { CopyToClipboard } from '@/components/copy-to-clipboard';

type PropsType = {
  response: string;
};

function getDisplayText(response: string): string {
  const trimmed = response.trim();

  if (!trimmed) {
    return '';
  }

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;

      if (parsed && typeof parsed === 'object' && 'response' in parsed) {
        const wrappedResponse = (parsed as { response?: unknown }).response;

        if (typeof wrappedResponse === 'string') {
          return wrappedResponse;
        }

        if (wrappedResponse != null) {
          return String(wrappedResponse);
        }
      }
    } catch {
      // Keep the original text if it is not a JSON wrapper.
    }
  }

  return trimmed;
}

export default function AiResponse({ response }: PropsType) {
  const displayText = getDisplayText(response);

  return (
    <div className="max-w-3xl">
      <div className="bg-white dark:bg-white/5 shadow-theme-xs rounded-2xl rounded-tl-sm py-3.5 px-5 max-w-3xl border border-gray-100 dark:border-gray-800">
        <div className="prose prose-sm dark:prose-invert max-w-none
          prose-headings:font-semibold prose-headings:text-gray-800 dark:prose-headings:text-white/90
          prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-7 prose-p:my-2
          prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:my-0.5
          prose-strong:text-gray-800 dark:prose-strong:text-white/90
          prose-code:bg-gray-100 dark:prose-code:bg-white/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
          prose-ul:my-2 prose-ol:my-2
        ">
          <ReactMarkdown>{displayText}</ReactMarkdown>
        </div>
      </div>

      <div className="mt-2 text-gray-500 dark:text-gray-400">
        <CopyToClipboard text={displayText} />
      </div>
    </div>
  );
}
