'use client';

import { useState } from 'react';
import DocumentChatPanel from './document-chat-panel';

type Props = {
  documentId: string;
};

export default function DocumentChatButton({ documentId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group flex w-full items-center gap-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-blue-500 px-3 py-2.5 text-xs font-semibold text-white transition hover:from-primary-600 hover:to-blue-600 hover:shadow-lg"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/20">
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </span>
        <span className="flex-1 text-left">Tanyakan tentang dokumen ini</span>
        <svg className="h-3.5 w-3.5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <DocumentChatPanel
        documentId={documentId}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
