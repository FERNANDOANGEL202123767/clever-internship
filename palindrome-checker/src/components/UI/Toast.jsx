import { Toaster } from 'react-hot-toast';

const Toast = () => (
  <Toaster
    position="top-center"
    toastOptions={{
      duration: 3000,
      style: {
        background: '#1f2937',
        color: '#ffffff',
        borderRadius: '10px',
        fontWeight: '500',
        padding: '12px 24px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
      },
      success: {
        duration: 2000,
        iconTheme: { primary: '#34d399', secondary: '#ffffff' },
      },
      error: {
        duration: 3000,
        iconTheme: { primary: '#ef4444', secondary: '#ffffff' },
      },
      loading: {
        duration: Infinity,
        iconTheme: { primary: '#3b82f6', secondary: '#ffffff' },
      },
    }}
  />
);

export default Toast;