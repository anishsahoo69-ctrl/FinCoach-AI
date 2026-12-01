import React from 'react';

const colorClasses = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
};

export const ProgressBar = ({
  value = 0,
  max = 100,
  color,
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const percentage = Math.min(Math.max(Math.round((value / max) * 100), 0), 100);

  // Auto-color based on percentage if not explicitly provided
  const barColor =
    color ||
    (percentage >= 100
      ? 'danger'
      : percentage >= 80
      ? 'warning'
      : percentage >= 50
      ? 'primary'
      : 'success');

  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-medium text-text-secondary dark:text-dark-text-secondary mb-1.5">
          <span>{percentage}%</span>
          <span>
            {value} / {max}
          </span>
        </div>
      )}
      <div
        className={`w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden ${heightClass}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            colorClasses[barColor] || colorClasses.primary
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
