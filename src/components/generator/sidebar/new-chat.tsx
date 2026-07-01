'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

type PropsType = {
  toggleSidebar: () => void;
};

export function NewChat({ toggleSidebar }: PropsType) {
  const router = useRouter();
  const [isCreating, setIsCreating] = useState(false);

  async function handleNewChat() {
    if (isCreating) {
      return;
    }

    setIsCreating(true);

    try {
      const meResponse = await fetch('/api/auth/me', { credentials: 'include' });

      if (meResponse.ok) {
        const user = await meResponse.json();

        const sessionResponse = await fetch('/api/chat/session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            user_id: user.id,
            session_title: 'Chat Baru',
          }),
        });

        const sessionData = await sessionResponse.json().catch(() => null);

        if (sessionResponse.ok && sessionData?.session_id) {
          router.push(`/text-generator/${sessionData.session_id}`);
          toggleSidebar();
          return;
        }
      }

      router.push('/text-generator');
      toggleSidebar();
    } catch (error) {
      console.error('Failed to create a new chat:', error);
      router.push('/text-generator');
      toggleSidebar();
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleNewChat}
      className="w-full bg-gradient-to-r from-primary-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 font-medium text-sm transition text-white py-3 px-5 rounded-full flex items-center justify-center disabled:pointer-events-none disabled:opacity-80 shadow-sm"
      disabled={isCreating}
    >
      {isCreating ? 'Membuat...' : 'Chat Baru'}
    </button>
  );
}
