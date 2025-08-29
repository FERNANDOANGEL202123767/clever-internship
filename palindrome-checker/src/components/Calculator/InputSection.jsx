import { RotateCcw } from 'lucide-react';

const InputSection = ({ input, setInput, onCalculate, onReset, loading }) => {
  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    onCalculate();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit(e);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
      <div>
        <div className="mb-6">
          <label htmlFor="input" className="block text-lg font-medium text-gray-300 mb-3">
            Ingresa el texto a verificar:
          </label>
          <textarea
            id="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe aquí tu texto... (ej: salas, oso, reconocer)"
            className="w-full p-4 border-2 border-gray-600 rounded-lg focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all resize-none bg-gray-700 text-white"
            rows="3"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleSubmit}
            disabled={!input.trim() || loading}
            className="flex-1 bg-gradient-to-r from-gray-800 to-blue-900 text-white py-3 px-6 rounded-lg font-semibold hover:from-gray-900 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                Analizando...
              </span>
            ) : (
              'Verificar Palíndromo'
            )}
          </button>
          <button
            onClick={onReset}
            className="flex items-center justify-center py-3 px-6 border-2 border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-all transform hover:scale-105"
          >
            <RotateCcw size={20} className="mr-2" />
            Limpiar
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputSection;