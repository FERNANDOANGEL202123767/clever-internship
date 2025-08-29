import { AlertTriangle, X } from 'lucide-react';

const ConfirmModal = ({ isOpen, onConfirm, onCancel, title, message }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel}></div>
      <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 animate-in fade-in zoom-in">
        <div className="flex items-center justify-between p-6 pb-4">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-full mr-3">
              <AlertTriangle className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          </div>
          <button onClick={onCancel} className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="px-6 pb-6">
          <p className="text-gray-600 mb-6">{message}</p>
          <div className="flex gap-3 justify-end">
            <button onClick={onCancel} className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">Cancelar</button>
            <button onClick={onConfirm} className="px-5 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600">Confirmar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;