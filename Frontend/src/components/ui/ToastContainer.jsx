import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { removeToast } from '../../store/uiSlice';

const iconMap = {
  success: { Icon: CheckCircle2, color: 'text-success bg-success-light' },
  warning: { Icon: AlertTriangle, color: 'text-warning bg-warning-light' },
  error: { Icon: XCircle, color: 'text-danger bg-danger-light' },
  info: { Icon: Info, color: 'text-primary bg-primary-light' },
};

export const ToastContainer = () => {
  const dispatch = useDispatch();
  const toasts = useSelector((state) => state.ui?.toasts || []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const { Icon, color } = iconMap[toast.type] || iconMap.info;
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 p-4 rounded-xl bg-surface dark:bg-dark-surface shadow-lg border border-border-light dark:border-dark-border transition-all animate-in slide-in-from-right-5 duration-200"
          >
            <div className={`p-2 rounded-lg ${color}`}>
              <Icon className="w-5 h-5 shrink-0" />
            </div>
            <div className="flex-1 min-w-0">
              {toast.title && (
                <h4 className="text-sm font-semibold text-brand-text dark:text-dark-text">
                  {toast.title}
                </h4>
              )}
              {toast.message && (
                <p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-0.5">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              onClick={() => dispatch(removeToast(toast.id))}
              className="text-text-muted hover:text-brand-text dark:hover:text-dark-text rounded-md p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
