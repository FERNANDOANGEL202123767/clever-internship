import { AlertTriangle, X } from 'lucide-react';

const ConfirmDeleteModal = ({ isOpen, onConfirm, onCancel, title, message }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCancel}></div>
      <div className="relative bg-gray-800 rounded-xl shadow-2xl max-w-md w-full mx-4 animate-in fade-in zoom-in">
        <div className="flex items-center justify-between p-6 pb-4">
          <div className="flex items-center">
            <div className="p-2 bg-orange-900/50 rounded-full mr-3">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
          </div>
          <button onClick={onCancel} className="p-1 hover:bg-gray-700 rounded-full">
            <X className="w-5 h-5 text-gray-300" />
          </button>
        </div>
        <div className="px-6 pb-6">
          <p className="text-gray-300 mb-6">{message}</p>
          <div className="flex gap-3 justify-end">
            <button onClick={onCancel} className="px-5 py-2.5 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600">Cancelar</button>
            <button onClick={onConfirm} className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700">Eliminar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;