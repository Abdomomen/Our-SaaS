// export const SelectSlider = ({ data, value, setValue }) => {
//   return (
//     <select value={value} onChange={(e) => setValue(e.target.value)}>
//       <option value=''>اختر المحافظة</option>

//       {data.map((item) => (
//         <option key={item.id} value={item.id}>
//           {item.name}
//         </option>
//       ))}
//     </select>
//   );
// };

'use client';

import { useEffect, useRef, useState } from 'react';

export const SelectSlider = ({ data, value, setValue, placeholder }) => {
  const [open, setOpen] = useState(false);
  const selectRef = useRef(null);

  const selectedItem = data.find((item) => item.id === Number(value));

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={selectRef}
      className={`relative z-0 w-full max-w-md ${open ? 'z-50' : ''}`}
      dir='rtl'
    >
      {/* Select Button */}
      <button
        type='button'
        onPointerDown={() => setOpen((prev) => !prev)}
        className='
          flex h-12 w-full items-center justify-between
          rounded-xl border border-gray-300
          bg-white px-4
          text-sm
          transition-all duration-200
          hover:border-gray-400
          focus:outline-none
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-500/10
        '
      >
        <span className={selectedItem ? 'text-gray-900' : 'text-gray-400'}>
          {selectedItem ? selectedItem.name : placeholder}
        </span>

        <svg
          className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          viewBox='0 0 20 20'
          fill='currentColor'
        >
          <path
            fillRule='evenodd'
            d='M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z'
            clipRule='evenodd'
          />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className='
    absolute left-0 top-full z-[9999] mt-2 w-full
    overflow-hidden
    rounded-xl
    border border-gray-200
    bg-white
    p-1
    shadow-lg
  '
        >
          {data.map((item) => (
            <button
              type='button'
              key={item.id}
              onPointerDown={() => {
                setValue(item.id);
                setOpen(false);
              }}
              className={`
                w-full rounded-lg
                px-4 py-3
                text-right text-sm
                transition-colors
                ${
                  Number(value) === item.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
