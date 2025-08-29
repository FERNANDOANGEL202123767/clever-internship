import { Plus, Trash2 } from 'lucide-react';

const InputSection = ({ inputValue, onChange, onCalculate, onClear, isCalculating, hasCalculation }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
    <div className="flex flex-col md:flex-row gap-4 items-end">
      <div className="flex-1">
        <label htmlFor="numberInput" className="block text-sm font-medium text-white mb-2">Número a procesar</label>
        <input
          id="numberInput"
          type="text"
          value={inputValue}
          onChange={onChange}
          placeholder="Ej: 12345"
          className="w-full px-4 py-3 
             border border-gray-300 
             rounded-lg text-lg font-mono 
             focus:ring-2 focus:ring-blue-400 
             focus:border-transparent
             bg-white text-black" 
          onKeyPress={(e) => e.key === 'Enter' && onCalculate()}
        />
      </div>
      <div className="flex gap-2">
        <button
          onClick={onCalculate}
          disabled={!inputValue || isCalculating}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2 transform hover:scale-105"
        >
          <Plus className="w-5 h-5" />
          {isCalculating ? 'Calculando...' : 'Calcular'}
        </button>
        {hasCalculation && (
          <button onClick={onClear} className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
            <Trash2 className="w-5 h-5" />
            Limpiar
          </button>
        )}
      </div>
    </div>
  </div>
);

export default InputSection;