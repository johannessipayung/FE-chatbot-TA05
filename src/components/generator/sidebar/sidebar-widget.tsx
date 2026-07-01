import { getCurrentYear } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  image?: string;
}

export default function SidebarWidget() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getCurrentUser();

    function onUserLogin() {
      getCurrentUser();
    }

    window.addEventListener('user:login', onUserLogin);

    return () => {
      window.removeEventListener('user:login', onUserLogin);
    };
  }, []);

  async function getCurrentUser() {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (!res.ok) {
        setUser(null);
        return;
      }

      const data = await res.json();
      setUser(data);
    } catch (e) {
      console.error(e);
      setUser(null);
    }
  }

  return (
    <div>
      {/* <!-- User profile --> */}
      <div className="pt-5 pb-3 px-3 rounded-2xl widget-bg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
              {user ? user.name : 'Tamu'}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {user ? user.email : 'Belum masuk'}
            </p>
          </div>

          <span className="bg-white dark:bg-white/10 text-[#344054] dark:text-white/70 px-2 py-0.5 text-xs font-medium rounded-full">
            Gratis
          </span>
        </div>
      </div>
      <div className="mt-3 px-3 text-center tracking-wide text-xs text-gray-400">
        &copy; {getCurrentYear()} Hak Cipta Dilindungi
      </div>
    </div>
  );
}
