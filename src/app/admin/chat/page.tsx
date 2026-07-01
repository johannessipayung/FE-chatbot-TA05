'use client';

import { useEffect, useState } from 'react';
import AdminTable from '@/components/admin/admin-table';
import AdminSearch from '@/components/admin/admin-search';

type Session = {
  id_session?: number | string;
  id?: number | string;
  id_user?: number | string;
  session_title?: string;
  created_at?: string;
  // joined fields from backend (optional):
  user_name?: string;
  message_count?: number;
};

type Message = {
  id_message?: number | string;
  id?: number | string;
  id_session?: number | string;
  sender?: string;
  message_text?: string;
  created_at?: string;
};

export default function RiwayatChatPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [loadingMessages, setLoadingMessages] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/sessions', { cache: 'no-store', credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          const arr = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : [];
          setSessions(arr);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function toggleExpand(sessionId: string) {
    if (expandedId === sessionId) {
      setExpandedId(null);
      return;
    }

    setExpandedId(sessionId);

    if (messages[sessionId]) return; // already loaded

    setLoadingMessages(sessionId);
    try {
      const res = await fetch(`/api/admin/sessions/${sessionId}`, { cache: 'no-store', credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        const msgs = data.messages || data.chat_messages || data.data?.messages || [];
        setMessages((prev) => ({ ...prev, [sessionId]: msgs }));
      }
    } catch {
      // silent
    } finally {
      setLoadingMessages(null);
    }
  }

  const filtered = sessions.filter((s) => {
    const title = (s.session_title || '').toLowerCase();
    const user = (s.user_name || '').toLowerCase();
    return (
      !search ||
      title.includes(search.toLowerCase()) ||
      user.includes(search.toLowerCase())
    );
  });

  function formatDate(dateStr?: string) {
    if (!dateStr) return '-';
    try {
      return new Date(dateStr).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  }

  const columns = [
    {
      header: 'Sesi',
      render: (s: Session) => (
        <div>
          <p className="font-medium text-gray-800 dark:text-white">
            {s.session_title || 'Tanpa judul'}
          </p>
          <p className="mt-0.5 text-xs text-gray-400">
            {s.user_name || `User #${s.id_user || '?'}`}
          </p>
        </div>
      ),
    },
    {
      header: 'Pesan',
      render: (s: Session) => (
        <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
          {s.message_count ?? 0} pesan
        </span>
      ),
      className: 'w-32',
    },
    {
      header: 'Tanggal',
      render: (s: Session) => (
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(s.created_at)}
        </span>
      ),
      className: 'w-44',
    },
    {
      header: 'Aksi',
      render: (s: Session) => {
        const id = String(s.id_session ?? s.id);
        const isExpanded = expandedId === id;
        return (
          <button
            onClick={() => toggleExpand(id)}
            className="rounded-lg bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary-600 transition hover:bg-primary-100 dark:bg-primary-500/10 dark:text-primary-400 dark:hover:bg-primary-500/20"
          >
            {isExpanded ? 'Tutup' : 'Lihat Pesan'}
          </button>
        );
      },
      className: 'w-28',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-500 dark:text-primary-300">
          Riwayat Chat
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          Riwayat Percakapan
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Pantau semua sesi percakapan antara pengguna dan chatbot.
        </p>
      </div>

      <AdminSearch
        value={search}
        onChange={setSearch}
        placeholder="Cari sesi atau pengguna..."
      />

      <AdminTable
        columns={columns}
        data={filtered}
        keyExtractor={(s) => String(s.id_session ?? s.id ?? Math.random())}
        loading={loading}
        emptyText="Belum ada riwayat chat"
      />

      {/* Expanded messages panel */}
      {expandedId && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-dark-primary">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Detail Percakapan
            </h3>
            <button
              onClick={() => setExpandedId(null)}
              className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Tutup
            </button>
          </div>

          {loadingMessages === expandedId ? (
            <div className="space-y-3">
              <div className="h-16 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
              <div className="h-16 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
              <div className="h-16 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
            </div>
          ) : messages[expandedId]?.length > 0 ? (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {messages[expandedId].map((msg, idx) => {
                const isUser = (msg.sender || '').toLowerCase() === 'user';
                return (
                  <div
                    key={msg.id_message ?? msg.id ?? idx}
                    className={`rounded-xl p-4 ${
                      isUser
                        ? 'bg-primary-50 dark:bg-primary-500/10 ml-0 mr-12'
                        : 'bg-gray-50 dark:bg-gray-800 ml-12 mr-0'
                    }`}
                  >
                    <p className="text-xs font-semibold mb-1 text-gray-500 dark:text-gray-400">
                      {isUser ? 'Pengguna' : 'Chatbot'}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {msg.message_text || '-'}
                    </p>
                    {msg.created_at && (
                      <p className="mt-1 text-xs text-gray-400">
                        {formatDate(msg.created_at)}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Tidak ada pesan dalam sesi ini.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
