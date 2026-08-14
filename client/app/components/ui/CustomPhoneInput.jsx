import { useState } from 'react';

export const CustomPhoneInput = ({ value, onChange, placeholder, country }) => {
  const [phone, setPhone] = useState();
  return (
    <div className='flex h-12 w-full items-center overflow-hidden rounded-xl border border-gray-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'>
      <button
        type='button'
        className='flex h-full items-center gap-1 border-r border-gray-200 px-3 text-sm font-medium text-gray-700'
      >
        +20
        <span className='text-xs text-gray-400'>⌄</span>
      </button>

      <input
        type='tel'
        placeholder='10 1234 5678'
        className='h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-gray-400'
      />
    </div>
  );
};
