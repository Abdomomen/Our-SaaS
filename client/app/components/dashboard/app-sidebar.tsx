'use client';

import { NavMain } from '../dashboard/nav-main';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from './ui/sidebar';

import {
  LayoutDashboardIcon,
  UsersIcon,
  GraduationCapIcon,
  BookOpenIcon,
  ClipboardListIcon,
  BarChart3Icon,
  SettingsIcon,
  CommandIcon,
} from 'lucide-react';

import { LogoutButton } from './logout-button';

const data = {
  navMain: [
    {
      title: 'لوحة التحكم',
      url: '/admin/dashboard',
      icon: <LayoutDashboardIcon />,
    },
    {
      title: 'الطلاب',
      url: '/admin/students',
      icon: <UsersIcon />,
    },
    {
      title: 'المدرسين',
      url: '/admin/teachers',
      icon: <GraduationCapIcon />,
    },
    {
      title: 'الكورسات',
      url: '/admin/courses',
      icon: <BookOpenIcon />,
    },
    {
      title: 'طلبات التسجيل',
      url: '/admin/registrations',
      icon: <ClipboardListIcon />,
    },
    {
      title: 'التقارير',
      url: '/admin/reports',
      icon: <BarChart3Icon />,
    },
    {
      title: 'الإعدادات',
      url: '/admin/settings',
      icon: <SettingsIcon />,
    },
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible='offcanvas' {...props}>
      {/* Header */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className='data-[slot=sidebar-menu-button]:p-1.5!'
              render={<a href='/admin/dashboard' />}
            >
              <CommandIcon className='size-5!' />

              <span className='text-base font-semibold'>EduSaaS</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <LogoutButton />
      </SidebarFooter>
    </Sidebar>
  );
}
