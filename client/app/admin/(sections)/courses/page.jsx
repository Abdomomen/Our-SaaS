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

const courses = [
  {
    id: 1,
    name: 'الرياضيات - الصف الأول',
    teacher: 'أحمد محمود',
    grade: 'الصف الأول',
    students: 120,
    status: 'منشور',
  },
  {
    id: 2,
    name: 'اللغة العربية - الصف الثاني',
    teacher: 'محمد علي',
    grade: 'الصف الثاني',
    students: 95,
    status: 'منشور',
  },
  {
    id: 3,
    name: 'اللغة الإنجليزية - الصف الثالث',
    teacher: 'سارة حسن',
    grade: 'الصف الثالث',
    students: 70,
    status: 'مسودة',
  },
];

export default function CoursesPage() {
  return (
    <div className='flex flex-1 flex-col gap-6 p-6' dir='rtl'>
      {/* Header */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>الكورسات</h1>

          <p className='text-sm text-muted-foreground'>
            إدارة جميع الكورسات الموجودة على المنصة
          </p>
        </div>

        <Button>
          <Plus className='ml-2 size-4' />
          إضافة كورس
        </Button>
      </div>

      {/* Stats */}
      <div className='grid gap-4 md:grid-cols-4'>
        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              إجمالي الكورسات
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>48</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              الكورسات المنشورة
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>42</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              المسودات
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>6</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm text-muted-foreground'>
              إجمالي المشتركين
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className='text-3xl font-bold'>1,850</p>
          </CardContent>
        </Card>
      </div>

      {/* Courses Table */}
      <Card>
        <CardHeader>
          <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
            <CardTitle>قائمة الكورسات</CardTitle>

            <div className='relative w-full md:w-72'>
              <Search className='absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />

              <Input placeholder='ابحث عن كورس...' className='pr-9' />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
              <thead>
                <tr className='border-b text-right'>
                  <th className='p-4'>الكورس</th>
                  <th className='p-4'>المدرس</th>
                  <th className='p-4'>الصف</th>
                  <th className='p-4'>الطلاب</th>
                  <th className='p-4'>الحالة</th>
                  <th className='p-4'>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className='border-b last:border-0'>
                    <td className='p-4 font-medium'>{course.name}</td>

                    <td className='p-4'>{course.teacher}</td>

                    <td className='p-4'>{course.grade}</td>

                    <td className='p-4'>{course.students}</td>

                    <td className='p-4'>
                      <span
                        className={
                          course.status === 'منشور'
                            ? 'rounded-full bg-green-100 px-3 py-1 text-xs text-green-700'
                            : 'rounded-full bg-yellow-100 px-3 py-1 text-xs text-yellow-700'
                        }
                      >
                        {course.status}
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
