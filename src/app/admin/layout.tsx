import AdminShell from '@/components/admin/admin-shell';
import AdminOnly from '@/components/AdminOnly';
import type { ReactNode } from 'react';

export default function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <AdminOnly>
      <AdminShell>{children}</AdminShell>
    </AdminOnly>
  );
}
