'use client';

import { Checkbox } from '@/components/ui/inputs/checkbox';
import { Input } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';
import { EyeCloseIcon, EyeIcon } from '@/icons/icons';
import { authValidation } from '@/lib/zod/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';

type Inputs = z.infer<typeof authValidation.login>;

export default function SignInForm() {
  const form = useForm<Inputs>({
    resolver: zodResolver(authValidation.login),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  async function onSubmit(data: Inputs) {
    setIsLoading(true);
    const result = await login(data.email, data.password);
    if (result.ok) {
      toast.success('Login berhasil.');
    } else {
      toast.error(result.error || 'Email atau password salah.');
    }
    setIsLoading(false);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        control={form.control}
        name="email"
        render={({ field, fieldState }) => (
          <div>
            <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Alamat Email
            </Label>
            <div className="relative mt-1.5">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <svg className="h-4.5 w-4.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <Input
                {...field}
                id="email"
                type="email"
                placeholder="nama@email.com"
                disabled={isLoading}
                className="pl-10"
              />
            </div>
            {fieldState.error && (
              <p className="mt-1.5 text-xs text-red-500">{fieldState.error.message}</p>
            )}
          </div>
        )}
      />

      <div>
        <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Kata Sandi
        </Label>
        <div className="relative mt-1.5">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <svg className="h-4.5 w-4.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <Input
            type={isShowPassword ? 'text' : 'password'}
            placeholder="Masukkan kata sandi"
            id="password"
            disabled={isLoading}
            className="pl-10"
            {...form.register('password')}
          />
          <button
            type="button"
            onClick={handleShowPassword}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400 transition"
          >
            {isShowPassword ? <EyeIcon /> : <EyeCloseIcon />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <Checkbox
          label="Ingat saya"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          name="remember_me"
        />
        <Link
          href="/reset-password"
          className="text-sm font-medium text-primary-500 hover:text-primary-600 transition"
        >
          Lupa kata sandi?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-primary-500 to-blue-500 hover:from-primary-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sedang masuk...
          </span>
        ) : (
          'Masuk'
        )}
      </button>
    </form>
  );
}
