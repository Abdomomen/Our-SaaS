'use client';

import {
  Users,
  GraduationCap,
  BookOpen,
  UserPlus,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../../../components/dashboard/ui/card';

const stats = [
  {
    title: 'إجمالي الطلاب',
    value: '1,250',
    change: '+12.5%',
    description: 'مقارنة بالشهر الماضي',
    icon: Users,
    positive: true,
  },
  {
    title: 'إجمالي المدرسين',
    value: '85',
    change: '+8.2%',
    description: 'مقارنة بالشهر الماضي',
    icon: GraduationCap,
    positive: true,
  },
  {
    title: 'إجمالي الكورسات',
    value: '48',
    change: '+5.4%',
    description: 'مقارنة بالشهر الماضي',
    icon: BookOpen,
    positive: true,
  },
  {
    title: 'طلبات التسجيل',
    value: '124',
    change: '-3.1%',
    description: 'مقارنة بالشهر الماضي',
    icon: UserPlus,
    positive: false,
  },
];

const monthlyData = [
  { month: 'يناير', students: 820, registrations: 74 },
  { month: 'فبراير', students: 900, registrations: 82 },
  { month: 'مارس', students: 960, registrations: 91 },
  { month: 'أبريل', students: 1050, registrations: 98 },
  { month: 'مايو', students: 1120, registrations: 110 },
  { month: 'يونيو', students: 1250, registrations: 124 },
];

export default function ReportsPage() {
  return (
    <div className='flex flex-1 flex-col gap-6 p-6' dir='rtl'>
      {/* Header */}
      <div>
        <h1 className='text-2xl font-bold'>التقارير</h1>

        <p className='mt-1 text-sm text-muted-foreground'>
          نظرة عامة على أداء المنصة والإحصائيات
        </p>
      </div>

      {/* Stats */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title}>
              <CardHeader className='flex flex-row items-center justify-between'>
                <CardTitle className='text-sm font-medium text-muted-foreground'>
                  {stat.title}
                </CardTitle>

                <Icon className='size-5 text-muted-foreground' />
              </CardHeader>

              <CardContent>
                <div className='text-3xl font-bold'>{stat.value}</div>

                <div className='mt-2 flex items-center gap-1 text-xs'>
                  {stat.positive ? (
                    <TrendingUp className='size-4 text-green-600' />
                  ) : (
                    <TrendingDown className='size-4 text-red-600' />
                  )}

                  <span
                    className={
                      stat.positive
                        ? 'font-medium text-green-600'
                        : 'font-medium text-red-600'
                    }
                  >
                    {stat.change}
                  </span>

                  <span className='text-muted-foreground'>
                    {stat.description}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Overview */}
      <div className='grid gap-6 lg:grid-cols-2'>
        {/* Students */}
        <Card>
          <CardHeader>
            <CardTitle>نمو الطلاب</CardTitle>
          </CardHeader>

          <CardContent>
            <div className='space-y-4'>
              {monthlyData.map((item) => (
                <div key={item.month}>
                  <div className='mb-2 flex items-center justify-between text-sm'>
                    <span>{item.month}</span>

                    <span className='font-medium'>{item.students} طالب</span>
                  </div>

                  <div className='h-2 overflow-hidden rounded-full bg-muted'>
                    <div
                      className='h-full rounded-full bg-primary'
                      style={{
                        width: `${(item.students / 1250) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Registrations */}
        <Card>
          <CardHeader>
            <CardTitle>طلبات التسجيل</CardTitle>
          </CardHeader>

          <CardContent>
            <div className='space-y-4'>
              {monthlyData.map((item) => (
                <div key={item.month}>
                  <div className='mb-2 flex items-center justify-between text-sm'>
                    <span>{item.month}</span>

                    <span className='font-medium'>
                      {item.registrations} طلب
                    </span>
                  </div>

                  <div className='h-2 overflow-hidden rounded-full bg-muted'>
                    <div
                      className='h-full rounded-full bg-primary'
                      style={{
                        width: `${(item.registrations / 124) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>ملخص المنصة</CardTitle>
        </CardHeader>

        <CardContent>
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            <div>
              <p className='text-sm text-muted-foreground'>
                متوسط الطلاب لكل مدرس
              </p>

              <p className='mt-1 text-2xl font-bold'>14.7</p>
            </div>

            <div>
              <p className='text-sm text-muted-foreground'>
                متوسط الطلاب لكل كورس
              </p>

              <p className='mt-1 text-2xl font-bold'>38.5</p>
            </div>

            <div>
              <p className='text-sm text-muted-foreground'>
                نسبة قبول التسجيلات
              </p>

              <p className='mt-1 text-2xl font-bold'>86%</p>
            </div>

            <div>
              <p className='text-sm text-muted-foreground'>معدل نمو الطلاب</p>

              <p className='mt-1 text-2xl font-bold text-green-600'>+12.5%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
