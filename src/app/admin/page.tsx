'use client';

import { useRouter } from 'next/navigation';
import PartnerOverlay from '@/components/kinsalle/PartnerOverlay';

export default function AdminPage() {
  const router = useRouter();

  return <PartnerOverlay onBack={() => router.push('/')} />;
}
