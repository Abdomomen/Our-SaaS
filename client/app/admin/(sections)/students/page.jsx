'use client';

import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react';

import { Input } from '../../../components/dashboard/ui/input';
import { Button } from '../../../components/dashboard/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../../../components/dashboard/ui/card';

const students = [
  {
    id: 1,
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    grade: 'الصف الأول',
    government: 'القاهرة',
    status: 'نشط',
  },
  {
    id: 2,
    name: 'محمد علي',
    email: 'mohamed@example.com',
    grade: 'الصف الثاني',
    government: 'الجيزة',
    status: 'نشط',
  },
  {
    id: 3,
    name: 'عمر حسن',
    email: 'omar@example.com',
    grade: 'الصف الثالث',
    government: 'الإسكندرية',
    status: 'موقوف',
  },
];

export default function StudentsPage() {
  return (
    <div className='flex flex-1 flex-col gap-6 p-6' dir='rtl'>
      {/* Header */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>الطلاب</h1>

          <p className='text-sm text-muted-foreground'>
            إدارة جميع الطلاب المسجلين في المنصة
          </p>
        </div>

        <Button>
          <Plus className='ml-2 size-4' />
          إضافة طالب
        </Button>
      </div>

      {/* Stats */}
      <div className='grid gap-4 md:grid-cols-3'>
        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              إجمالي الطلاب
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>1,250</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              الطلاب النشطون
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>1,180</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              الموقوفون
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>70</p>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
            <CardTitle>قائمة الطلاب</CardTitle>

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
                  <th className='p-4'>الصف</th>
                  <th className='p-4'>المحافظة</th>
                  <th className='p-4'>الحالة</th>
                  <th className='p-4'>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className='border-b last:border-0'>
                    <td className='p-4 font-medium'>{student.name}</td>

                    <td className='p-4 text-muted-foreground'>
                      {student.email}
                    </td>

                    <td className='p-4'>{student.grade}</td>

                    <td className='p-4'>{student.government}</td>

                    <td className='p-4'>
                      <span
                        className={
                          student.status === 'نشط'
                            ? 'rounded-full bg-green-100 px-3 py-1 text-xs text-green-700'
                            : 'rounded-full bg-red-100 px-3 py-1 text-xs text-red-700'
                        }
                      >
                        {student.status}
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
