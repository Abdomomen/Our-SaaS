'use client';

import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  MoreHorizontal,
} from 'lucide-react';

import { Input } from '../../../components/dashboard/ui/input';
import { Button } from '../../../components/dashboard/ui/button';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../../../components/dashboard/ui/card';

const teachers = [
  {
    id: 1,
    name: 'أحمد محمود',
    email: 'ahmed@example.com',
    subject: 'الرياضيات',
    courses: 4,
    students: 180,
    status: 'نشط',
  },
  {
    id: 2,
    name: 'محمد علي',
    email: 'mohamed@example.com',
    subject: 'اللغة العربية',
    courses: 3,
    students: 120,
    status: 'نشط',
  },
  {
    id: 3,
    name: 'سارة حسن',
    email: 'sara@example.com',
    subject: 'اللغة الإنجليزية',
    courses: 2,
    students: 95,
    status: 'موقوف',
  },
];

export default function TeachersPage() {
  return (
    <div className='flex flex-1 flex-col gap-6 p-6' dir='rtl'>
      {/* Header */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>المدرسين</h1>

          <p className='text-sm text-muted-foreground'>
            إدارة المدرسين والكورسات الخاصة بهم
          </p>
        </div>

        <Button>
          <Plus className='ml-2 size-4' />
          إضافة مدرس
        </Button>
      </div>

      {/* Stats */}
      <div className='grid gap-4 md:grid-cols-3'>
        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              إجمالي المدرسين
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>85</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              المدرسين النشطين
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>78</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              المدرسين الموقوفين
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>7</p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
            <CardTitle>قائمة المدرسين</CardTitle>

            <div className='relative w-full md:w-72'>
              <Search className='absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />

              <Input placeholder='ابحث عن مدرس...' className='pr-9' />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b text-right'>
                  <th className='p-4'>المدرس</th>
                  <th className='p-4'>البريد الإلكتروني</th>
                  <th className='p-4'>المادة</th>
                  <th className='p-4'>الكورسات</th>
                  <th className='p-4'>الطلاب</th>
                  <th className='p-4'>الحالة</th>
                  <th className='p-4'>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id} className='border-b last:border-0'>
                    <td className='p-4 font-medium'>{teacher.name}</td>

                    <td className='p-4 text-muted-foreground'>
                      {teacher.email}
                    </td>

                    <td className='p-4'>{teacher.subject}</td>

                    <td className='p-4'>{teacher.courses}</td>

                    <td className='p-4'>{teacher.students}</td>

                    <td className='p-4'>
                      <span
                        className={
                          teacher.status === 'نشط'
                            ? 'rounded-full bg-green-100 px-3 py-1 text-xs text-green-700'
                            : 'rounded-full bg-red-100 px-3 py-1 text-xs text-red-700'
                        }
                      >
                        {teacher.status}
                      </span>
                    </td>

                    <td className='p-4'>
                      <div className='flex items-center gap-1'>
                        <Button size='icon' variant='ghost'>
                          <Eye />
                        </Button>

                        <Button size='icon' variant='ghost'>
                          <Pencil />
                        </Button>

                        <Button size='icon' variant='ghost'>
                          <Trash2 />
                        </Button>

                        <Button size='icon' variant='ghost'>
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
