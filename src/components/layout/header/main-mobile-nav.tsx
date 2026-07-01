'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { ChevronDownIcon } from '@/icons/icons';
import { cn } from '@/lib/utils';

import { navItems } from './nav-items';

interface MobileMenuProps {
  isOpen: boolean;
}

interface User {
  id: number;
  name: string;
  email: string;
  image?: string;
}

export default function MainMobileNav({
  isOpen
}: MobileMenuProps) {

  const pathname = usePathname();

  const [activeDropdown, setActiveDropdown] = useState('');
  const [user, setUser] = useState<User | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    getCurrentUser();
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
    }
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });

      window.location.reload();

    } catch (error) {
      console.log(error);
    }
  }

  const toggleDropdown = (key: string) => {
    setActiveDropdown(
      activeDropdown === key ? '' : key
    );
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className='lg:hidden h-screen absolute top-full bg-white dark:bg-dark-primary w-full border-b'>
      <div className='flex flex-col justify-between h-full'>

        <div className='flex-1 overflow-y-auto'>
          <div className='pt-2 pb-3 space-y-1 px-4'>

            {navItems.map((item) => {

              if (item.type === 'link') {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'block px-4 py-3 rounded-md text-base transition-colors',
                      pathname === item.href
                        ? 'font-semibold text-primary-500 bg-blue-50 dark:bg-blue-500/10'
                        : 'text-gray-700 dark:text-gray-300'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label}>
                  <button
                    onClick={() =>
                      toggleDropdown(item.label)
                    }
                    className='flex justify-between items-center w-full px-4 py-3 text-base text-gray-700 dark:text-gray-300'
                  >
                    <span>
                      {item.label}
                    </span>

                    <span
                      className={cn(
                        'transition-transform',
                        activeDropdown === item.label &&
                        'rotate-180'
                      )}
                    >
                      <ChevronDownIcon />
                    </span>
                  </button>

                  {activeDropdown === item.label && (
                    <div className='pl-4'>
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className='block px-3 py-2.5 text-base text-gray-600 dark:text-gray-400'
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}

                </div>
              );

            })}
          </div>
        </div>

        <div className='border-t p-6'>
          {user ? (

            <div className='space-y-4'>
              <div className='flex items-center gap-3'>

                <Image
                  src={
                    user.image ||
                    '/images/default-avatar.png'
                  }
                  alt='Profile'
                  width={50}
                  height={50}
                  className='rounded-full'
                />

                <div>
                  <p className='font-medium'>
                    {user.name}
                  </p>

                  <p className='text-sm text-gray-500'>
                    {user.email}
                  </p>
                </div>

              </div>

              <Link
                href='/profile'
                className='block py-2'
              >
                Profile
              </Link>

              <Link
                href='/settings'
                className='block py-2'
              >
                Settings
              </Link>

              <button
                onClick={handleLogout}
                className='text-red-500 py-2'
              >
                Logout
              </button>

            </div>

          ) : (

            <div className='flex flex-col gap-3'>
              <Link
                href='/signin'
                className='text-sm block w-full border h-11 px-5 py-3 rounded-full text-center'
              >
                Sign In
              </Link>

              <Link
                href='/signup'
                className='flex justify-center items-center px-5 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full h-11 font-semibold transition-colors'
              >
                Get Started Free
              </Link>
            </div>

          )}
        </div>

      </div>
    </div>
  );
}