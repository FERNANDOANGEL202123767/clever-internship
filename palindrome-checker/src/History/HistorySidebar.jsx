import { History, Trash2 } from 'lucide-react';
import { useState } from 'react';
import ConfirmModal from '../components/UI/ConfirmModal';

const HistorySidebar = ({ history, onClearHistory, onDeleteItem, onSelectFromHistory }) => {
  const [showModal, setShowModal] = useState(false);

  const handleClearHistory = () => {
    onClearHistory();
    setShowModal(false);
  };

  return (
    <>
      <div className="bg-gray-800 rounded-xl shadow-lg p-6 h-fit">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center">
            <History className="mr-2 text-blue-400" />
            Historial
          </h3>
          {history.length > 0 && (
            <button
              onClick={() => setShowModal(true)}
              className="text-red-600 hover:text-red-700 p-2 hover:bg-red-800/50 rounded-lg transition-all transform hover:scale-110"
              title="Limpiar historial"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">📝</div>
            <p className="text-gray-400 text-sm">No hay verificaciones recientes</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {history.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-gray-700 rounded-lg border-l-4 border-gray-600 hover:bg-blue-900/50 transition-all transform hover:scale-102"
              >
                <div className="flex justify-between items-center">
                  <div onClick={() => onSelectFromHistory(item.input)} className="flex-1 cursor-pointer">
                    <div className="font-mono text-sm font-semibold text-blue-400">"{item.input}"</div>
                    <div className={`text-xs mt-1 ${item.result ? 'text-green-700' : 'text-red-600'}`}>
                      {item.result ? '✓ Palíndromo' : '✗ No palíndromo'}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">{item.timestamp}</div>
                  </div>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    className="p-2 text-red-600 hover:bg-red-800/50 rounded-full transition-colors transform hover:scale-110"
                    title="Eliminar entrada"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <ConfirmModal
        isOpen={showModal}
        onConfirm={handleClearHistory}
        onCancel={() => setShowModal(false)}
        title="Limpiar Historial"
        message="¿Estás seguro de que quieres eliminar todo el historial? Esta acción no se puede deshacer."
      />
    </>
  );
};

export default HistorySidebar;