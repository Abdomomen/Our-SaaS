'use client';

import { Separator } from '@/app/components/dashboard/ui/separator';
import { SidebarTrigger } from '@/app/components/dashboard/ui/sidebar';

export function AdminHeader() {
  return (
    <header className='flex h-14 shrink-0 items-center gap-2 border-b'>
      <div className='flex w-full items-center gap-2 px-4'>
        <SidebarTrigger />

        <Separator orientation='vertical' className='mx-2 h-4' />

        <div>
          <h1 className='text-base font-semibold'>لوحة التحكم</h1>

          <p className='text-xs text-muted-foreground'>EduSaaS Admin</p>
        </div>
      </div>
    </header>
  );
}
