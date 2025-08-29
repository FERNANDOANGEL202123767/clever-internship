import { ArrowRight, CheckCircle, Copy } from 'lucide-react';
import toast from 'react-hot-toast';

const CalculationStep = ({ step, isAnimating }) => {
  const copyStepToClipboard = () => {
    const stepText = `Paso ${step.step}: ${step.operation} = ${step.runningSum}`;
    navigator.clipboard.writeText(stepText)
      .then(() => toast.success(`✅ Paso ${step.step} copiado`, { duration: 2000 }))
      .catch(() => toast.error('❌ Error al copiar', { duration: 2000 }));
  };

  return (
    <div className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-500 transform group hover:shadow-md
      ${isAnimating ? 'bg-blue-50 border-blue-200 scale-105 shadow-lg animate-pulse' : 'bg-gray-50 border-gray-200'}
      ${step.isLast ? 'ring-2 ring-green-200 bg-green-50 border-green-200' : ''}`}>
      <div className="flex items-center space-x-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm
          ${step.isLast ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'}`}>
          {step.step}
        </div>
        <div className="text-lg font-mono font-medium">{step.operation}</div>
      </div>
      <div className="flex items-center space-x-3">
        <ArrowRight className="w-5 h-5 text-gray-400" />
        <div className={`px-4 py-2 rounded-full text-lg font-bold shadow-sm
          ${step.isLast ? 'bg-green-100 text-green-800 ring-1 ring-green-200' : 'bg-blue-100 text-blue-800 ring-1 ring-blue-200'}`}>
          {step.runningSum}
        </div>
        {step.isLast && <CheckCircle className="w-6 h-6 text-green-500" />}
        <button onClick={copyStepToClipboard} className="opacity-0 group-hover:opacity-100 p-2 hover:bg-gray-200 rounded-full" title="Copiar paso">
          <Copy className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </div>
  );
};

export default CalculationStep;