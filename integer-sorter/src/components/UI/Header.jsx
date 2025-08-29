import { SortAsc } from 'lucide-react';

const Header = () => (
  <header className="bg-gradient-to-r from-gray-800 to-blue-900 text-white py-6 shadow-lg">
    <div className="container mx-auto px-4">
      <div className="text-center flex justify-center items-center">
        <SortAsc className="w-12 h-12 text-blue-400 mr-3" />
        <div>
          <h1 className="text-4xl font-bold mb-2">Ordenador de Números</h1>
          <p className="text-lg text-gray-300">Ordena una lista de números enteros en orden ascendente</p>
        </div>
      </div>
    </div>
  </header>
);

export default Header;