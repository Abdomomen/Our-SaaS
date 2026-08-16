'use client';

import { Bell, Lock, User, Shield, Save } from 'lucide-react';

import { Input } from '../../../components/dashboard/ui/input';
import { Button } from '../../../components/dashboard/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../components/dashboard/ui/card';

export default function SettingsPage() {
  return (
    <div className='flex flex-1 flex-col gap-6 p-6' dir='rtl'>
      {/* Header */}
      <div>
        <h1 className='text-2xl font-bold'>الإعدادات</h1>

        <p className='mt-1 text-sm text-muted-foreground'>
          إدارة إعدادات حساب الإدارة والمنصة
        </p>
      </div>

      {/* Account */}
      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <User className='size-5' />

            <div>
              <CardTitle>معلومات الحساب</CardTitle>

              <CardDescription>تعديل معلومات حساب الأدمن</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className='grid gap-4 md:grid-cols-2'>
          <div className='space-y-2'>
            <label className='text-sm font-medium'>الاسم</label>

            <Input defaultValue='Admin' />
          </div>

          <div className='space-y-2'>
            <label className='text-sm font-medium'>البريد الإلكتروني</label>

            <Input type='email' defaultValue='admin@example.com' />
          </div>
        </CardContent>
      </Card>

      {/* Password */}
      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <Lock className='size-5' />

            <div>
              <CardTitle>كلمة المرور</CardTitle>

              <CardDescription>تغيير كلمة مرور الحساب</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className='space-y-4'>
          <div className='space-y-2'>
            <label className='text-sm font-medium'>كلمة المرور الحالية</label>

            <Input type='password' />
          </div>

          <div className='grid gap-4 md:grid-cols-2'>
            <div className='space-y-2'>
              <label className='text-sm font-medium'>كلمة المرور الجديدة</label>

              <Input type='password' />
            </div>

            <div className='space-y-2'>
              <label className='text-sm font-medium'>تأكيد كلمة المرور</label>

              <Input type='password' />
            </div>
          </div>

          <Button>
            <Save className='ml-2 size-4' />
            حفظ التغييرات
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <Bell className='size-5' />

            <div>
              <CardTitle>الإشعارات</CardTitle>

              <CardDescription>التحكم في إشعارات الإدارة</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className='space-y-4'>
          <label className='flex cursor-pointer items-center justify-between rounded-lg border p-4'>
            <div>
              <p className='font-medium'>طلبات التسجيل</p>

              <p className='text-sm text-muted-foreground'>
                إشعار عند تسجيل طالب جديد
              </p>
            </div>

            <input type='checkbox' defaultChecked className='size-4' />
          </label>

          <label className='flex cursor-pointer items-center justify-between rounded-lg border p-4'>
            <div>
              <p className='font-medium'>إشعارات النظام</p>

              <p className='text-sm text-muted-foreground'>
                إشعارات مهمة خاصة بالمنصة
              </p>
            </div>

            <input type='checkbox' defaultChecked className='size-4' />
          </label>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <div className='flex items-center gap-3'>
            <Shield className='size-5' />

            <div>
              <CardTitle>الأمان</CardTitle>

              <CardDescription>إعدادات أمان حساب الإدارة</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className='flex items-center justify-between rounded-lg border p-4'>
            <div>
              <p className='font-medium'>المصادقة الثنائية</p>

              <p className='text-sm text-muted-foreground'>
                حماية إضافية لحساب الأدمن
              </p>
            </div>

            <Button variant='outline'>تفعيل</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
