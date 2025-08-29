import { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const CalculationStep = ({ step, index, isActive, delay }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!isVisible) return null;

  const getStepColor = (type) => {
    switch (type) {
      case 'input': return 'border-blue-400 bg-gray-700';
      case 'process': return 'border-yellow-600 bg-gray-700';
      case 'comparison': return 'border-blue-400 bg-gray-700';
      case 'success': return 'border-green-700 bg-gray-700';
      case 'error': return 'border-red-600 bg-gray-700';
      default: return 'border-gray-600 bg-gray-700';
    }
  };

  const getStepIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle className="text-green-700" size={24} />;
      case 'error': return <XCircle className="text-red-600" size={24} />;
      default: return <div className="w-8 h-8 bg-blue-400 text-white rounded-full flex items-center justify-center text-sm font-bold">{index + 1}</div>;
    }
  };

  return (
    <div className={`border-2 rounded-lg p-6 mb-4 transform transition-all duration-500 ${isActive ? 'scale-105' : 'scale-100'} ${getStepColor(step.type)} animate-in fade-in`}>
      <div className="flex items-start">
        <div className="mr-4 flex-shrink-0">{getStepIcon(step.type)}</div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white mb-2">{step.title}</h4>
          <div className="text-gray-300 font-mono text-lg bg-gray-600 p-3 rounded border border-gray-500">{step.content}</div>
        </div>
      </div>
    </div>
  );
};

export default CalculationStep;