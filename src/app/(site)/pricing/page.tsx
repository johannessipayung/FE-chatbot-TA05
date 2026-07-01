import type { Metadata } from 'next';
import PricingSection from '@/components/sections/daftar_peraturan';

export const metadata: Metadata = {
  title: 'Pricing',
};

export default async function PricingPage() {
  return (
    <>
      <PricingSection />
    </>
  );
}
