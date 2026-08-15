'use client';

import { useState } from 'react';
import { TextInput } from '../ui/TextInput';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../hooks/useAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const router = useRouter();

  const { login } = useAuth();

  const handleLoginBtn = async (e) => {
    e.preventDefault();

    await login({
      email,
      password,
    });
  };

  return (
    <form
      className='mt-10 mb-10 flex min-h-screen w-full max-w-md flex-col items-center gap-8 px-4 text-center sm:w-600 md:w-700 lg:w-900'
      dir='rtl'
      onSubmit={handleLoginBtn}
    >
      <h1 className='text-4xl font-bold'>تسجيل الدخول</h1>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          البريد الإلكتروني
        </label>

        <TextInput
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='البريد الإلكتروني'
        />
      </div>

      <div className='flex w-full flex-col items-center gap-2'>
        <label className='w-full text-right text-xl font-semibold'>
          كلمة المرور
        </label>

        <TextInput
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='كلمة المرور'
        />
      </div>

      <button
        type='button'
        className='self-start text-sm font-bold text-blue-600'
      >
        نسيت كلمة المرور؟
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
        تسجيل الدخول
      </button>

      <div className='flex w-full flex-row justify-between'>
        <p>ليس لديك حساب ؟</p>

        <button
          type='button'
          className='font-semibold text-blue-600'
          onClick={() => router.push('/auth/register')}
        >
          إنشاء حساب
        </button>
      </div>
    </form>
  );
}
