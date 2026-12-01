import React from 'react';
import Button from './Button';

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center p-8 rounded-2xl border-2 border-dashed border-border-light dark:border-dark-border bg-slate-50/50 dark:bg-dark-surface/40 ${className}`}
    >
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary mb-4">
          <Icon className="w-7 h-7" />
        </div>
      )}
      <h3 className="text-base font-semibold text-brand-text dark:text-dark-text mb-1">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary max-w-sm mb-5">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
