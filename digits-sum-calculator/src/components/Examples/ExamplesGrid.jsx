import { EXAMPLE_CASES } from '../../constants/examples';

const ExamplesGrid = ({ onLoadExample }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
    <h3 className="text-lg font-semibold text-gray-800 mb-4">Casos de Ejemplo</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {EXAMPLE_CASES.map((example, index) => (
        <div
          key={index}
          className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-blue-50 transition-all transform hover:scale-105 border border-gray-200 hover:border-blue-300"
          onClick={() => onLoadExample(example)}
        >
          <div className="text-sm text-gray-600 mb-1">Entrada:</div>
          <div className="font-mono text-lg text-blue-500 font-semibold">{example.input}</div>
          <div className="text-sm text-gray-600 mt-2 mb-1">Resultado:</div>
          <div className="font-bold text-green-500 text-lg">{example.expected}</div>
          <div className="text-xs text-gray-500 mt-2 bg-white/70 px-2 py-1 rounded">{example.description}</div>
        </div>
      ))}
    </div>
  </div>
);

export default ExamplesGrid;