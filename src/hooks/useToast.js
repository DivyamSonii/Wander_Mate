import { useState, useCallback, useRef } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);
  const nextIdRef = useRef(0);

  const showToast = useCallback((message, type = 'info') => {
    const id = ++nextIdRef.current;
    setToasts(prev => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 4000);
  }, []);

  return { toasts, showToast };
}
