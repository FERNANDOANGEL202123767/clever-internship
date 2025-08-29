import CalculationStep from '../Calculator/CalculationStep';
import { Copy } from 'lucide-react';

const ResultsDisplay = ({ calculation, animatingStep, onCopyResult }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
    <div className="mb-6 flex justify-between items-start">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Resultado para: <span className="text-blue-400 font-mono">{calculation.originalNumber}</span></h2>
        <div className="text-lg text-gray-300">Expresión: <span className="font-mono bg-gray-700 px-3 py-1 rounded-lg">{calculation.expression}</span></div>
      </div>
      <button onClick={onCopyResult} className="p-3 text-blue-400 hover:bg-blue-900/50 rounded-lg transition-colors" title="Copiar resultado">
        <Copy className="w-5 h-5" />
      </button>
    </div>
    <div className="space-y-3 mb-6">
      <h3 className="text-xl font-semibold text-white mb-4">Pasos del Cálculo</h3>
      {calculation.steps.map((step, index) => (
        <CalculationStep key={index} step={step} isAnimating={animatingStep === index} />
      ))}
    </div>
    <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900 text-white rounded-xl p-6 text-center shadow-lg">
      <div className="text-lg font-medium mb-2"> Resultado Final</div>
      <div className="text-3xl font-bold">Suma de dígitos ({calculation.originalNumber}) = {calculation.finalResult}</div>
    </div>
  </div>
);

export default ResultsDisplay;