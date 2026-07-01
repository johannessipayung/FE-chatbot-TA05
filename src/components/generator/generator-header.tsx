import { CloseIcon, MenuIcon } from '@/icons/icons';
import Image from 'next/image';
import Link from 'next/link';
import DesktopNav from '../layout/header/desktop-nav';
import ThemeToggle from '../layout/header/theme-toggle';

export default function GeneratorHeader({
  toggleSidebar,
  sidebarOpen,
}: {
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}) {
  return (
    <header className="bg-white dark:bg-dark-primary border-b dark:border-gray-800 border-gray-100 sticky top-0 z-50 py-2 lg:py-2.5">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 items-center lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center gap-3">
              {/* <!-- Mobile menu button --> */}
              <button
                aria-label="Toggle left sidebar"
                onClick={toggleSidebar}
                className="rounded-md text-gray-400 lg:hidden"
              >
                {sidebarOpen ? (
                  <CloseIcon className="size-6" />
                ) : (
                  <MenuIcon className="size-6" />
                )}
              </button>

              <div className="flex items-center">
                <Link href="/">
                  <Image
                    src="/images/logo-black.png"
                    className="block dark:hidden"
                    width={160}
                    height={30}
                    alt="Logo Chatbot"
                  />
                  <Image
                    src="/images/logo-white.png"
                    className="hidden dark:block"
                    width={160}
                    height={30}
                    alt="Logo Chatbot"
                  />
                </Link>
              </div>
            </div>
          </div>

          <DesktopNav />

          <div className="flex items-center gap-3 justify-self-end">
            <ThemeToggle />
          
          </div>
        </div>
      </div>
    </header>
  );
}
