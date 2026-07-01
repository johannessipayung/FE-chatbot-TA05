'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { CloseIcon, MenuIcon } from '@/icons/icons';

import DesktopNav from './desktop-nav';
import MainMobileNav from './main-mobile-nav';
import ThemeToggle from './theme-toggle';

interface User {
  id: number;
  name: string;
  email: string;
  image?: string;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const profileRef = useRef<HTMLDivElement>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    // Re-check current user on navigation so header updates after client-side login
    getCurrentUser();
  }, [pathname]);

  useEffect(() => {
    function onUserLogin() {
      getCurrentUser();
    }

    window.addEventListener('user:login', onUserLogin);

    return () => {
      window.removeEventListener('user:login', onUserLogin);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    }

    document.addEventListener(
      'mousedown',
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      );
    };
  }, []);

  async function getCurrentUser() {
    try {
      const response = await fetch('/api/auth/me', { credentials: 'include' });

      if (!response.ok) {
        setUser(null);
        return;
      }

      const data = await response.json();

      setUser(data);

    } catch (error) {
      console.log(error);
      setUser(null);

    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });

      setUser(null);

      window.location.reload();

    } catch (error) {
      console.log(error);
    }
  }

  return (
    <header className='bg-white dark:bg-dark-primary border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 py-2 lg:py-2.5'>
      <div className='px-4 sm:px-6 lg:px-7'>
        <div className='grid grid-cols-2 items-center lg:grid-cols-[1fr_auto_1fr]'>

          <div className='flex items-center'>
            <Link
              href='/'
              className='flex items-end gap-2'
            >
              <Image
                src='/images/logo-black.png'
                alt='Logo'
                width={160}
                height={30}
                className='block dark:hidden'
              />

              <Image
                src='/images/logo-white.png'
                alt='Logo'
                width={160}
                height={30}
                className='hidden dark:block'
              />
            </Link>
          </div>

          <DesktopNav />

          <div className='flex items-center gap-4 justify-self-end'>
            <ThemeToggle />

            <button
              onClick={(e) => {
                e.stopPropagation();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className='lg:hidden'
            >
              {mobileMenuOpen ? (
                <CloseIcon />
              ) : (
                <MenuIcon />
              )}
            </button>

            {!loading && (
              user ? (
                <div
                  ref={profileRef}
                  className='relative hidden lg:block'
                >
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className='flex items-center gap-3 rounded-full px-2 py-1 hover:bg-gray-100'
                  >
                    <Image
                      src={user.image || '/images/default-avatar.png'}
                      alt='Profile'
                      width={40}
                      height={40}
                      className='rounded-full'
                    />

                    <div className='text-left'>
                      <p className='text-sm font-medium'>
                        {user.name}
                      </p>

                      <p className='text-xs text-gray-500'>
                        {user.email}
                      </p>
                    </div>
                  </button>

                  {profileOpen && (
                    <div className='absolute right-0 top-14 w-56 rounded-xl bg-white dark:bg-dark-secondary dark:border-gray-700 shadow-lg border border-gray-100 overflow-hidden'>
                      <Link
                        href='/profile'
                        className='block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                      >
                        Profil
                      </Link>

                      <Link
                        href='/settings'
                        className='block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                      >
                        Pengaturan
                      </Link>

                      <button
                        onClick={handleLogout}
                        className='w-full text-left px-4 py-3 text-red-500 hover:bg-gray-100 dark:hover:bg-white/5'
                      >
                        Keluar
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    href='/signin'
                    className='hidden lg:block text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500'
                  >
                    Masuk
                  </Link>

                  <Link
                    href='/signup'
                    className='hidden lg:inline-flex px-5 py-3 bg-primary-500 hover:bg-primary-600 rounded-full text-white text-sm font-semibold transition-colors'
                  >
                    Daftar Gratis
                  </Link>
                </>
              )
            )}
          </div>

        </div>
      </div>

      <MainMobileNav
        isOpen={mobileMenuOpen}
      />
    </header>
  );
}