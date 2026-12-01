import React from 'react';

export const Input = React.forwardRef(function Input(
  {
    label,
    icon: Icon,
    error,
    helperText,
    type = 'text',
    className = '',
    options = [],
    id,
    ...props
  },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-[#111827] dark:text-[#F9FAFB] mb-1.5"
        >
          {label}
        </label>
      )}

      <div className="relative rounded-xl">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#94A3B8] dark:text-[#64748B]">
            <Icon className="h-4 w-4" />
          </div>
        )}

        {type === 'textarea' ? (
          <textarea
            ref={ref}
            id={inputId}
            className={`block w-full rounded-xl border bg-white dark:bg-[#111827] text-[#111827] dark:text-[#F9FAFB] text-sm transition-all duration-150 p-3 placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#625BEE] focus:border-transparent ${
              Icon ? 'pl-10' : ''
            } ${
              error
                ? 'border-[#DC2626] focus:ring-[#DC2626]'
                : 'border-[#E5E7EB] dark:border-[#1F2937] hover:border-[#D1D5DB] dark:hover:border-[#374151]'
            }`}
            rows={4}
            {...props}
          />
        ) : type === 'select' ? (
          <select
            ref={ref}
            id={inputId}
            className={`block w-full rounded-xl border bg-white dark:bg-[#111827] text-[#111827] dark:text-[#F9FAFB] text-sm transition-all duration-150 py-2.5 px-3 placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#625BEE] focus:border-transparent ${
              Icon ? 'pl-10' : ''
            } ${
              error
                ? 'border-[#DC2626] focus:ring-[#DC2626]'
                : 'border-[#E5E7EB] dark:border-[#1F2937] hover:border-[#D1D5DB] dark:hover:border-[#374151]'
            }`}
            {...props}
          >
            {options.map((opt) => {
              const value = typeof opt === 'object' ? opt.value : opt;
              const labelText = typeof opt === 'object' ? opt.label : opt;
              return (
                <option key={value} value={value}>
                  {labelText}
                </option>
              );
            })}
          </select>
        ) : (
          <input
            ref={ref}
            id={inputId}
            type={type}
            className={`block w-full rounded-xl border bg-white dark:bg-[#111827] text-[#111827] dark:text-[#F9FAFB] text-sm transition-all duration-150 py-2.5 placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#625BEE] focus:border-transparent ${
              Icon ? 'pl-10 pr-3.5' : 'px-3.5'
            } ${
              error
                ? 'border-[#DC2626] focus:ring-[#DC2626]'
                : 'border-[#E5E7EB] dark:border-[#1F2937] hover:border-[#D1D5DB] dark:hover:border-[#374151]'
            }`}
            {...props}
          />
        )}
      </div>

      {error ? (
        <p className="mt-1 text-xs text-[#DC2626] flex items-center gap-1">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-[#64748B] dark:text-[#9CA3AF]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export default Input;
