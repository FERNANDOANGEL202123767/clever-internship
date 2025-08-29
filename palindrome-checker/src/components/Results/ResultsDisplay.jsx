import CalculationStep from '../Calculator/CalculationStep';
import { CheckCircle, XCircle } from 'lucide-react';

const ResultsDisplay = ({ analysis, showSteps }) => {
  if (!analysis) return null;
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
      <div className="text-center mb-8">
        <div className={`inline-flex items-center px-6 py-3 rounded-full text-xl font-bold ${analysis.result ? 'bg-green-700/50 text-green-300' : 'bg-red-600/50 text-red-300'}`}>
          {analysis.result ? <CheckCircle className="mr-2" size={24} /> : <XCircle className="mr-2" size={24} />}
          {analysis.result ? '¡ES UN PALÍNDROMO!' : 'NO ES UN PALÍNDROMO'}
        </div>
      </div>
      {showSteps && (
        <div>
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Proceso paso a paso:</h3>
          {analysis.steps.map((step, index) => (
            <CalculationStep
              key={step.id}
              step={step}
              index={index}
              isActive={index === analysis.steps.length - 1}
              delay={index * 600}
            />
          ))}
        </div>
      )}
      <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900 text-white rounded-xl p-6 text-center shadow-lg mt-6">
        <div className="text-lg font-medium mb-2"> Resultado Final</div>
        <div className="text-3xl font-bold">{analysis.result ? 'Es un palíndromo' : 'No es un palíndromo'}</div>
      </div>
    </div>
  );
};

export default ResultsDisplay;