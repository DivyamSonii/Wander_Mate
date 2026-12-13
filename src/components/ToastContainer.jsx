import React from 'react';

function ToastContainer({ toasts }) {
  return (
    <div id="toast-container" className="toast-container">
      {toasts.map(toast => {
        let icon = 'fa-circle-info';
        if (toast.type === 'warning') icon = 'fa-triangle-exclamation';
        if (toast.type === 'success') icon = 'fa-circle-check';

        return (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <i className={`fa-solid ${icon}`}></i> <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}

export default ToastContainer;
