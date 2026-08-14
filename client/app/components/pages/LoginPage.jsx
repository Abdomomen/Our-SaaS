'use client';

import { useState } from 'react';
import { CustomPhoneInput } from '../ui/CustomPhoneInput';

const ar_words = {
  phone: 'رقم الهاتف:',
  password: 'كلمة المرور:',
  login: 'تسجيل الدخول',
};

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmitData = (e) => {
    e.preventDefault();
    const fullPhone = `+20${phone}`;
  };

  return (
    <form
      className='my-auto flex h-180 w-100 max-w-md flex-col items-center gap-8 text-center'
      // dir='rtl'
    >
      <h1 className='text-4xl font-bold'>{ar_words.login}</h1>

      <div className='flex w-[80%] flex-col gap-2'>
        <label className='font-semibold text-xl' dir='rtl'>
          {ar_words.phone}
        </label>
        <div className='flex h-12 w-full items-center overflow-hidden rounded-xl border border-gray-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'>
          <button
            type='button'
            className='flex h-full items-center gap-1 border-r border-gray-200 px-3 text-sm font-medium text-gray-700'
          >
            +20
          </button>

          <input
            type='tel'
            placeholder='10 1234 5678'
            className='h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-gray-400'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className='flex w-[80%] flex-col gap-2'>
        <label className='font-semibold text-xl' dir='rtl'>
          {ar_words.password}
        </label>

        <input
          type='password'
          className='rounded-2xl border border-gray-300 p-2 focus:outline-0'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        type='submit'
        className='w-[80%] rounded-xl bg-blue-600 p-2 text-white cursor-pointer hover:bg-blue-900 transition'
        onClick={handleSubmitData}
      >
        ارسال البيانات
      </button>
    </form>
  );
}
