'use client';

import { useState } from 'react';
import { CustomPhoneInput } from '../ui/CustomPhoneInput';
import { SelectSlider } from '../ui/SelectSlider';
import { TextInput } from '../ui/TextInput';
import { governorates } from '../../constants/governorates';
import { grades } from '../../constants/grades';
import { redirect } from 'next/navigation';

const ar_words = {
  phone: 'رقم الطالب',
  password: 'كلمة المرور',
  login: 'انشاء حساب',
  name: 'اسم الطالب',
  grade: 'انت في الصف',
  government: 'محافظة',
  parentNumber: 'رقم ولي الأمر',
};

export default function LoginPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [grade, setGrade] = useState('');
  const [government, setGovernment] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmitData = (e) => {
    e.preventDefault();

    const fullPhone = `+20${phone}`;
    const fullParentPhone = `+20${parentPhone}`;

    console.log({
      name,
      phone: fullPhone,
      parentPhone: fullParentPhone,
      government,
      grade,
      password,
    });
  };

  const handleLoginBtn = () => redirect('/auth/login');

  return (
    <form
      onSubmit={handleSubmitData}
      className='mb-40 mt-10 flex h-180 w-100 max-w-md flex-col items-center gap-8 text-center'
      dir='rtl'
    >
      <h1 className='text-4xl font-bold'>{ar_words.login}</h1>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-[80%] text-right text-xl font-semibold'>
          {ar_words.name}
        </label>

        <TextInput
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='اسم الطالب'
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-[80%] text-right text-xl font-semibold'>
          {ar_words.parentNumber}
        </label>

        <CustomPhoneInput
          value={parentPhone}
          onChange={(e) => setParentPhone(e.target.value)}
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-[80%] text-right text-xl font-semibold'>
          {ar_words.phone}
        </label>

        <CustomPhoneInput
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-[80%] text-right text-xl font-semibold'>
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
        <label className='w-[80%] text-right text-xl font-semibold'>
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
        <label className='w-[80%] text-right text-xl font-semibold'>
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
      >
        لديك حساب بالفعل؟
      </button>
      <button
        type='submit'
        className='
          w-[80%]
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
