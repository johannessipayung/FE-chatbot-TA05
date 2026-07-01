"use client";

import { NewChat } from './new-chat';
import SidebarWidget from './sidebar-widget';
import { SearchIcon } from '@/icons/icons';
import { useEffect, useState } from 'react';
import Link from 'next/link';

type Session = {
  session_id?: string | number;
  id?: string | number;
  session_title?: string;
  title?: string;
  created_at?: string;
};

type CurrentUser = {
  id: number;
  name: string;
  email: string;
};

export default function GeneratorSidebar({
  sidebarOpen,
  toggleSidebar,
}: {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadCurrentUser() {
      try {
        const response = await fetch('/api/auth/me', { credentials: 'include' });

        if (!response.ok) {
          if (mounted) {
            setUser(null);
          }

          return;
        }

        const data = (await response.json()) as CurrentUser;

        if (mounted) {
          setUser(data);
        }
      } catch (error) {
        console.error('Failed to load current user', error);

        if (mounted) {
          setUser(null);
        }
      }
    }

    loadCurrentUser();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadSessions() {
      if (!user?.id) {
        setSessions([]);
        return;
      }

      try {
        const query = user?.id ? `?user_id=${encodeURIComponent(String(user.id))}` : '';
        const res = await fetch(`/api/chat/sessions${query}`, { credentials: 'include' });
        if (!res.ok) return;
        const data = await res.json();

        if (!mounted) return;

        // Normalize array
        if (Array.isArray(data)) {
          setSessions(data);
        } else if (data?.sessions && Array.isArray(data.sessions)) {
          setSessions(data.sessions);
        } else if (data?.items && Array.isArray(data.items)) {
          setSessions(data.items);
        }
      } catch (e) {
        console.error('Failed to load sessions', e);
      }
    }

    loadSessions();

    return () => {
      mounted = false;
    };
  }, [user?.id]);

  function extractId(s: Session) {
    return (s.session_id ?? s.id ?? '').toString();
  }

  function extractTitle(s: Session) {
    return s.session_title ?? s.title ?? 'Chat';
  }

  return (
    <aside
      className={`max-lg:absolute inset-y-0 left-0 z-40 w-[288px] bg-white dark:bg-dark-primary border-r border-gray-100 dark:border-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex flex-col h-full">
        <div className="flex-[1_1_0] flex flex-col justify-between overflow-y-auto custom-scrollbar">
          <div className="px-3 pb-6 flex flex-col h-full">
            <div className="px-2">
              <NewChat toggleSidebar={toggleSidebar} />

              <div className="mt-4 relative">
                <input
                  type="search"
                  placeholder="Cari percakapan..."
                  className="w-full py-2.5 px-4 pr-12 dark:text-white dark:focus:border-gray-600 border border-gray-200 rounded-full dark:bg-dark-primary bg-white focus:outline-none focus:border focus:border-gray-300 text-sm placeholder:text-sm placeholder:text-gray-500 dark:border-gray-700 dark:placeholder:text-white/30 shadow-xs"
                />

                <SearchIcon className="absolute right-3.5 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto">
              {sessions.length === 0 ? (
                <div className="px-3 text-sm text-gray-400">Belum ada percakapan</div>
              ) : (
                <ul className="space-y-2 px-2">
                  {sessions.map((s) => {
                    const id = extractId(s);
                    const title = extractTitle(s);

                    if (!id) return null;

                    return (
                      <li key={id}>
                        <Link
                          href={`/text-generator/${id}`}
                          onClick={toggleSidebar}
                          className="block px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-white/90"
                        >
                          <div className="font-medium truncate">{title}</div>
                          {s.created_at ? (
                            <div className="text-xs text-gray-400">{new Date(s.created_at).toLocaleString()}</div>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="mt-4">
              <SidebarWidget />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
