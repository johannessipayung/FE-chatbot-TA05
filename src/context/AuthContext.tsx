'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';

export type AuthUser = {
  id_user: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
};

type AuthContextType = {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refetch: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refetch = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUser({
          id_user: data.id_user ?? data.id,
          name: data.name,
          email: data.email,
          role: data.role,
        });
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    async function check() {
      try {
        const res = await fetch('/api/auth/me', { credentials: 'include' });
        if (res.ok && mounted) {
          const data = await res.json();
          setUser({
            id_user: data.id_user ?? data.id,
            name: data.name,
            email: data.email,
            role: data.role,
          });
        }
      } catch {
        // silent
      } finally {
        if (mounted) setLoading(false);
      }
    }
    check();
    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.detail || data.error || 'Login gagal' };
        }
        // Set user from login response
        const u = data.user || data;
        setUser({
          id_user: u.id_user ?? u.id,
          name: u.name,
          email: u.email,
          role: u.role,
        });
        // Redirect based on role
        if (u.role === 'admin') {
          router.push('/admin/dashboard');
        } else {
          router.push('/');
        }
        return { ok: true };
      } catch {
        return { ok: false, error: 'Terjadi kesalahan' };
      }
    },
    [router],
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.detail || data.error || 'Register gagal' };
        }
        return { ok: true };
      } catch {
        return { ok: false, error: 'Terjadi kesalahan' };
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // silent
    } finally {
      setUser(null);
      router.push('/signin');
    }
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refetch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
