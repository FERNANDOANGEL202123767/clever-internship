import { Toaster } from 'react-hot-toast';

const Toast = () => (
  <Toaster
    toastOptions={{
      style: {
        borderRadius: '10px',
        fontWeight: '500',
      },
    }}
  />
);

export default Toast;