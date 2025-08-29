import { Calculator, Info } from 'lucide-react';

const Header = ({ showInfo }) => (
  <div className="text-center mb-8">
    <div className="flex justify-center items-center mb-4">
      <Calculator className="w-12 h-12 text-blue-500 mr-3" />
      <h1 className="text-4xl font-bold text-white">Calculadora de Suma de Dígitos</h1>
      <button onClick={showInfo} className="ml-3 p-2 text-blue-500 hover:bg-blue-100 rounded-full" title="Información">
        <Info className="w-6 h-6" />
      </button>
    </div>
    <p className="text-gray-600 text-lg max-w-3xl mx-auto">Ingresa un número entero y descubre cómo se suman sus dígitos paso a paso</p>
  </div>
);

export default Header;