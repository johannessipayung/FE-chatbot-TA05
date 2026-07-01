'use client';

import Link from 'next/link';
import SignupForm from './signup-form';
import { SignInWithGithub, SignInWithGoogle } from '../_components/social-auth';

export default function SignUpPage() {
  return (
    <section className="min-h-[calc(100vh-80px)] py-12 relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-secondary dark:to-dark-primary">
      <div className="wrapper">
        <div className="flex items-center justify-center min-h-full">
          <div className="relative w-full max-w-[480px]">
            {/* Card */}
            <div className="relative z-10 bg-white dark:bg-dark-primary rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
              {/* Header Gradient */}
              <div className="bg-gradient-to-r from-primary-500 to-blue-500 px-8 py-8 text-center">
                <h1 className="text-white font-bold text-2xl mb-1">
                  Buat Akun Baru
                </h1>
                <p className="text-white/80 text-sm">
                  Bergabung dengan Siperdik
                </p>
              </div>

              {/* Form Content */}
              <div className="px-8 py-8">
                {/* Social Auth */}
                <div className="grid grid-cols-2 gap-3">
                  <SignInWithGoogle />
                  <SignInWithGithub />
                </div>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white dark:bg-dark-primary px-4 text-gray-400">
                      atau daftar dengan email
                    </span>
                  </div>
                </div>

                {/* Sign Up Form */}
                <SignupForm />

                {/* Footer */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Sudah punya akun?{' '}
                    <Link
                      href="/signin"
                      className="font-semibold text-primary-500 hover:text-primary-600 transition"
                    >
                      Masuk di sini
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-200 dark:bg-primary-500/20 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-200 dark:bg-blue-500/20 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
