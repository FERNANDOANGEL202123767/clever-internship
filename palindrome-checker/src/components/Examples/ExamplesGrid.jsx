import { EXAMPLES } from '../../constants/examples';
import { BookOpen } from 'lucide-react';

const ExamplesGrid = ({ onSelectExample }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
    <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
      <BookOpen className="mr-3 text-blue-400" />
      Ejemplos para probar:
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {EXAMPLES.map((example, index) => (
        <button
          key={index}
          onClick={() => onSelectExample(example.text)}
          className="p-4 border-2 border-gray-600 rounded-lg hover:border-blue-400 hover:bg-blue-900/50 transition-all text-left transform hover:scale-105"
        >
          <div className="font-mono text-lg font-semibold text-white hover:text-blue-400">"{example.text}"</div>
          <div className="text-sm text-gray-300 mt-1">{example.description}</div>
        </button>
      ))}
    </div>
  </div>
);

export default ExamplesGrid;