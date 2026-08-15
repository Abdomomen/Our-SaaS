'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const TextInput = ({ value, onChange, placeholder, type = 'text' }) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';

  return (
    <div className='relative w-full'>
      <input
        type={isPassword && showPassword ? 'text' : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className='
          h-12 w-full
          rounded-xl
          border border-gray-300
          bg-white
          px-4
          text-sm
          outline-none
          transition-all duration-200
          placeholder:text-gray-400
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-500/10
        '
      />

      {isPassword && (
        <button
          type='button'
          onPointerDown={(e) => {
            e.preventDefault();
            setShowPassword((prev) => !prev);
          }}
          className='
    absolute left-3 top-1/2
    -translate-y-1/2
    z-10
    touch-manipulation
    text-gray-400
    transition
    hover:text-gray-700
  '
          aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </div>
  );
};
