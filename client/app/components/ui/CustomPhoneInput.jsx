'use client';

export const CustomPhoneInput = ({
  value,
  onChange,
  placeholder = '10 1234 5678',
}) => {
  return (
    <div
      className='
        flex h-12 w-[80%] items-center
        overflow-hidden
        rounded-xl
        border border-gray-300
        bg-white
        transition-all duration-200
        focus-within:border-blue-500
        focus-within:ring-4
        focus-within:ring-blue-500/10
      '
      dir='ltr'
    >
      <div
        className='
          flex h-full items-center
          border-r border-gray-200
          px-3
          text-sm font-medium
          text-gray-700
        '
      >
        +20
      </div>

      <input
        type='tel'
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className='
          h-full w-full
          bg-transparent
          px-3
          text-sm
          outline-none
          placeholder:text-gray-400
        '
      />
    </div>
  );
};
