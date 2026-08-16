import SectionCards from '../../components/dashboard/section-cards';

export default function DashboardPage() {
  return (
    <div className='flex flex-1 flex-col gap-4 p-4'>
      <div>
        <h1 className='text-2xl font-bold'>لوحة التحكم</h1>

        <p className='text-muted-foreground'>مرحبًا بك في لوحة تحكم EduSaaS</p>
      </div>

      <SectionCards
        title='إجمالي الطلاب'
        value='1,250'
        growth='+12.5%'
        footerText='زيادة في عدد الطلاب'
        description='إجمالي الطلاب المسجلين'
      />
    </div>
  );
}
