'use client';

import { useRouter } from 'next/navigation';
import { LogOutIcon } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';

import { Button } from './ui/button';

export function LogoutButton() {
  const router = useRouter();
  const { logout, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      router.replace('/auth/login');
    }
  };

  return (
    <Button
      variant='ghost'
      onClick={handleLogout}
      disabled={loading}
      className='w-full justify-start bg-red-600 text-white hover:bg-red-200 hover:text-red-700 font-semibold'
      dir='rtl'
    >
      <LogOutIcon className='ml-2 size-4' />

      {loading ? 'جاري تسجيل الخروج...' : 'تسجيل الخروج'}
    </Button>
  );
}
