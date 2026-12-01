import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { addToast, removeToast } from '../store/uiSlice';

const useToast = () => {
  const dispatch = useDispatch();

  const toast = useCallback(({ type = 'info', title, message, duration = 4000 }) => {
    const id = Date.now().toString();
    dispatch(addToast({ id, type, title, message }));
    if (duration > 0) {
      setTimeout(() => dispatch(removeToast(id)), duration);
    }
    return id;
  }, [dispatch]);

  const success = useCallback((title, message) => toast({ type: 'success', title, message }), [toast]);
  const error = useCallback((title, message) => toast({ type: 'error', title, message }), [toast]);
  const warning = useCallback((title, message) => toast({ type: 'warning', title, message }), [toast]);
  const info = useCallback((title, message) => toast({ type: 'info', title, message }), [toast]);

  return { toast, success, error, warning, info };
};

export default useToast;
