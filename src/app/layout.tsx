import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Onest } from 'next/font/google';
import './globals.css';
import { ToasterProvider } from './providers/toaster';
import { AuthProvider } from '@/context/AuthContext';

const onest = Onest({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Chatbot Peraturan Pendidikan Tinggi',
    template: '%s | Chatbot Peraturan Pendidikan Tinggi',
  },
  description:
    'Chatbot cerdas untuk mengakses informasi seputar peraturan, kebijakan, dan regulasi pendidikan tinggi di Indonesia. Dapatkan jawaban akurat dan cepat.',
  icons: [
    {
      url: '/images/logo-white.png',
      type: 'image/png',
      sizes: '32x32',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`bg-gray-50 dark:bg-dark-secondary min-h-screen flex flex-col ${onest.className}`}
      >
        <ThemeProvider disableTransitionOnChange>
          <AuthProvider>
            {/* ToasterProvider must render before the children components */}
            {/* https://github.com/emilkowalski/sonner/issues/168#issuecomment-1773734618 */}
            <ToasterProvider />

            <div className="isolate flex flex-col flex-1">{children}</div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
