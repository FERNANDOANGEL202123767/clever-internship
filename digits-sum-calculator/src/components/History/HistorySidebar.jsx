import { Trash2 } from 'lucide-react';

const HistorySidebar = ({ calculationHistory, onSelectFromHistory, onDeleteItem }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg p-6 h-fit">
    <h3 className="text-lg font-semibold text-white mb-4">📊 Historial</h3>
    {calculationHistory.length === 0 ? (
      <div className="text-center py-8">
        <div className="text-gray-400 mb-2"></div>
        <p className="text-gray-400 text-sm">No hay cálculos recientes</p>
      </div>
    ) : (
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {calculationHistory.map((item) => (
          <div
            key={item.id}
            className="p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-blue-900 transition-all transform hover:scale-102 border border-gray-600 hover:border-blue-700"
          >
            <div className="flex justify-between items-center">
              <div onClick={() => onSelectFromHistory(item.input)} className="flex-1">
                <div className="font-mono text-sm text-blue-400 font-semibold">{item.input}</div>
                <div className="text-xs text-gray-300 flex items-center justify-between mt-1">
                  <span>→ <strong>{item.result}</strong></span>
                  <span className="text-gray-400">{item.timestamp}</span>
                </div>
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
);

export default HistorySidebar;