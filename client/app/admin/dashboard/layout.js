import { AppSidebar } from '../../components/dashboard/app-sidebar';
import { AdminHeader } from '../../components/dashboard/admin-header';
import { SidebarProvider } from '../../components/dashboard/ui/sidebar';

export default function AdminLayout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <main className='flex min-h-screen w-full flex-1 flex-col'>
        <AdminHeader />

        {children}
      </main>
    </SidebarProvider>
  );
}
