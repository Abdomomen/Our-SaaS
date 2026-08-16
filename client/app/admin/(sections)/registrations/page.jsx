'use client';

import { Search, Eye, Check, X, MoreHorizontal } from 'lucide-react';

import { Input } from '../../../components/dashboard/ui/input';
import { Button } from '../../../components/dashboard/ui/button';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../../../components/dashboard/ui/card';

const registrations = [
  {
    id: 1,
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '01012345678',
    parentPhone: '01112345678',
    grade: 'الصف الأول',
    government: 'القاهرة',
    date: '16 أغسطس 2026',
  },
  {
    id: 2,
    name: 'محمد علي',
    email: 'mohamed@example.com',
    phone: '01098765432',
    parentPhone: '01198765432',
    grade: 'الصف الثاني',
    government: 'الجيزة',
    date: '15 أغسطس 2026',
  },
  {
    id: 3,
    name: 'عمر حسن',
    email: 'omar@example.com',
    phone: '01055555555',
    parentPhone: '01155555555',
    grade: 'الصف الثالث',
    government: 'الإسكندرية',
    date: '15 أغسطس 2026',
  },
];

export default function RegistrationsPage() {
  return (
    <div className='flex flex-1 flex-col gap-6 p-6' dir='rtl'>
      {/* Header */}
      <div>
        <h1 className='text-2xl font-bold'>طلبات التسجيل</h1>

        <p className='mt-1 text-sm text-muted-foreground'>
          مراجعة طلبات تسجيل الطلاب والموافقة عليها أو رفضها
        </p>
      </div>

      {/* Stats */}
      <div className='grid gap-4 md:grid-cols-3'>
        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              الطلبات المعلقة
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>24</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              تمت الموافقة اليوم
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>12</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              الطلبات المرفوضة
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>3</p>
          </CardContent>
        </Card>
      </div>

      {/* Requests */}
      <Card>
        <CardHeader>
          <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
            <CardTitle>الطلبات المعلقة</CardTitle>

            <div className='relative w-full md:w-72'>
              <Search className='absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />

              <Input placeholder='ابحث عن طالب...' className='pr-9' />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b text-right'>
                  <th className='p-4'>الطالب</th>
                  <th className='p-4'>البريد الإلكتروني</th>
                  <th className='p-4'>رقم الطالب</th>
                  <th className='p-4'>الصف</th>
                  <th className='p-4'>المحافظة</th>
                  <th className='p-4'>تاريخ الطلب</th>
                  <th className='p-4'>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {registrations.map((registration) => (
                  <tr key={registration.id} className='border-b last:border-0'>
                    <td className='p-4 font-medium'>{registration.name}</td>

                    <td className='p-4 text-muted-foreground'>
                      {registration.email}
                    </td>

                    <td className='p-4'>{registration.phone}</td>

                    <td className='p-4'>{registration.grade}</td>

                    <td className='p-4'>{registration.government}</td>

                    <td className='p-4 text-muted-foreground'>
                      {registration.date}
                    </td>

                    <td className='p-4'>
                      <div className='flex items-center gap-1'>
                        {/* View */}
                        <Button
                          size='icon'
                          variant='ghost'
                          title='عرض التفاصيل'
                        >
                          <Eye />
                        </Button>

                        {/* Approve */}
                        <Button
                          size='icon'
                          variant='ghost'
                          className='text-green-600 hover:bg-green-50 hover:text-green-700'
                          title='قبول'
                        >
                          <Check />
                        </Button>

                        {/* Reject */}
                        <Button
                          size='icon'
                          variant='ghost'
                          className='text-red-600 hover:bg-red-50 hover:text-red-700'
                          title='رفض'
                        >
                          <X />
                        </Button>

                        <Button size='icon' variant='ghost' title='المزيد'>
                          <MoreHorizontal />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
