 'use client';

import GeneratorChat from '@/components/generator/generator-chat';
import { useParams } from 'next/navigation';

export default function Page() {
  const params = useParams<{ chatId?: string }>();

  return <GeneratorChat chatId={params?.chatId} />;
}
