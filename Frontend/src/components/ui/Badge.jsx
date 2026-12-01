import React from 'react';

const variantClasses = {
  primary: 'bg-[#EEF2FF] text-[#625BEE] border-[#C7D2FE] dark:bg-[#625BEE]/15 dark:text-[#817CF3] dark:border-[#625BEE]/30',
  success: 'bg-[#DCFCE7] text-[#16A34A] border-[#BBF7D0] dark:bg-[#16A34A]/15 dark:text-[#4ADE80] dark:border-[#16A34A]/30',
  warning: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A] dark:bg-[#F59E0B]/15 dark:text-[#FBBF24] dark:border-[#F59E0B]/30',
  danger: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA] dark:bg-[#DC2626]/15 dark:text-[#F87171] dark:border-[#DC2626]/30',
  neutral: 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0] dark:bg-[#1F2937] dark:text-[#9CA3AF] dark:border-[#374151]',
};

const dotColors = {
  primary: 'bg-[#625BEE]',
  success: 'bg-[#16A34A]',
  warning: 'bg-[#D97706]',
  danger: 'bg-[#DC2626]',
  neutral: 'bg-[#94A3B8]',
};

export const Badge = ({
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } ${variantClasses[variant] || variantClasses.neutral} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            dotColors[variant] || dotColors.neutral
          }`}
        />
      )}
      {children}
    </span>
  );
};

export default Badge;
