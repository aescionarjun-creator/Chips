import React from 'react';
import { useStore } from '../../context/StoreContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toasts, removeToast } = useStore();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="region" aria-label="Notifications">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          {toast.type === 'success' && <CheckCircle2 size={18} className="text-green" style={{ color: '#4ade80', flexShrink: 0 }} />}
          {toast.type === 'error' && <AlertCircle size={18} style={{ color: '#f87171', flexShrink: 0 }} />}
          {toast.type === 'info' && <Info size={18} style={{ color: '#fbbf24', flexShrink: 0 }} />}
          <div style={{ flex: 1, fontSize: '0.88rem' }}>{toast.message}</div>
          <button
            onClick={() => removeToast(toast.id)}
            style={{ color: '#9ca3af', display: 'flex', alignItems: 'center' }}
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
