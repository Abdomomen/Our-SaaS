'use client';

import { useState } from 'react';
import { CustomPhoneInput } from '../ui/CustomPhoneInput';
import { SelectSlider } from '../ui/SelectSlider';
import { TextInput } from '../ui/TextInput';
import { governorates } from '../../constants/governorates';
import { grades } from '../../constants/grades';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';

const ar_words = {
  phone: 'رقم الطالب',
  password: 'كلمة المرور',
  login: 'انشاء حساب',
  name: 'اسم الطالب',
  grade: 'انت في الصف',
  government: 'محافظة',
  parentNumber: 'رقم ولي الأمر',
  email: 'البريد الألكتروني',
};

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [grade, setGrade] = useState('');
  const [government, setGovernment] = useState('');
  const [password, setPassword] = useState('');

  const { register, error } = useAuth();

  const handleSubmitData = async (e) => {
    e.preventDefault();

    const userNumber = `+20${phone}`;
    const parentNumber = `+20${parentPhone}`;

    await register({
      name,
      userNumber,
      parentPhone,
      government,
      grade: Number(grade),
      email,
      password,
    });
    alert(
      'تم انشاء حسابك بنجاح ! سوف يتم مراجعته بواسطه المالك , خلال 24 ساعه',
    );
  };

  const router = useRouter();

  const handleLoginBtn = () => router.push('/auth/login');

  return (
    <form
      onSubmit={handleSubmitData}
      className='mt-10 mb-10 flex min-h-screen w-full max-w-md flex-col items-center gap-8 px-4 text-center sm:w-600 md:w-700 lg:w-900'
      dir='rtl'
    >
      <h1 className='text-4xl font-bold'>{ar_words.login}</h1>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.name}
        </label>

        <TextInput
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='اسم الطالب'
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.parentNumber}
        </label>

        <CustomPhoneInput
          value={parentPhone}
          onChange={(e) => setParentPhone(e.target.value)}
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.phone}
        </label>

        <CustomPhoneInput
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.government}
        </label>

        <SelectSlider
          data={governorates}
          value={government}
          setValue={setGovernment}
          placeholder='اختر المحافظه'
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.grade}
        </label>

        <SelectSlider
          placeholder='اختر الصف'
          data={grades}
          value={grade}
          setValue={setGrade}
        />
      </div>
      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.email}
        </label>
        <TextInput
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={ar_words.email}
        />
      </div>
      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          {ar_words.password}
        </label>
        <TextInput
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={ar_words.password}
        />
      </div>
      <button
        className='text-blue-600 font-bold text-sm'
        onClick={handleLoginBtn}
        type='button'
      >
        لديك حساب بالفعل؟
      </button>
      <button
        type='submit'
        className='
          w-full
          cursor-pointer
          rounded-xl
          bg-blue-600
          p-2
          text-white
          transition
          hover:bg-blue-700
        '
      >
        إرسال البيانات
      </button>
    </form>
  );
}
