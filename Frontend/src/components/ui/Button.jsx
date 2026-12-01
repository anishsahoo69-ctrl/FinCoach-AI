import React from 'react';
import { Link } from 'react-router-dom';

const variantClasses = {
  primary: 'bg-[#625BEE] hover:bg-[#5046E5] active:bg-[#4338CA] text-white shadow-xs font-semibold',
  secondary: 'bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#625BEE] font-semibold border border-[#C7D2FE]',
  outline: 'border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-[#F9FAFB] hover:bg-[#F9FAFB] dark:hover:bg-[#1F2937] hover:border-[#D1D5DB] font-medium shadow-2xs',
  ghost: 'text-[#64748B] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB] hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937]',
  danger: 'bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-xs font-semibold',
  success: 'bg-[#16A34A] hover:bg-[#15803D] text-white shadow-xs font-semibold',
};

const sizeClasses = {
  sm: 'px-3.5 py-1.5 text-xs rounded-lg gap-1.5 min-h-[34px]',
  md: 'px-5 py-2 text-sm rounded-xl gap-2 min-h-[40px]',
  lg: 'px-6 py-2.5 text-base rounded-xl gap-2 min-h-[48px]',
};

export const Button = React.forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    children,
    icon: Icon,
    iconPosition = 'left',
    loading = false,
    disabled = false,
    fullWidth = false,
    as: Component,
    to,
    className = '',
    onClick,
    type = 'button',
    ...props
  },
  ref
) {
  const baseClasses = `inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#625BEE] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer ${
    variantClasses[variant] || variantClasses.primary
  } ${sizeClasses[size] || sizeClasses.md} ${fullWidth ? 'w-full' : ''} ${className}`;

  const content = (
    <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current inline-block"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!loading && Icon && iconPosition === 'left' && (
        <span className="shrink-0 inline-flex items-center">{React.isValidElement(Icon) ? Icon : <Icon className="w-4 h-4 inline-block" />}</span>
      )}
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">{children}</span>
      {!loading && Icon && iconPosition === 'right' && (
        <span className="shrink-0 inline-flex items-center">{React.isValidElement(Icon) ? Icon : <Icon className="w-4 h-4 inline-block" />}</span>
      )}
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (Component) {
    return (
      <Component ref={ref} className={baseClasses} onClick={onClick} {...props}>
        {content}
      </Component>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={baseClasses}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
});

export default Button;
