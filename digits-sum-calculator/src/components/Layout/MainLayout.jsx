import { useCalculator } from '../../hooks/useCalculator';
import Header from '../UI/Header';
import Toast from '../UI/Toast';
import ConfirmModal from '../UI/ConfirmModal';
import ConfirmDeleteModal from '../UI/ConfirmDeleteModal';
import InputSection from '../Calculator/InputSection';
import ExamplesGrid from '../Examples/ExamplesGrid';
import ResultsDisplay from '../Results/ResultsDisplay';
import HistorySidebar from '../History/HistorySidebar';
import toast from 'react-hot-toast';

const MainLayout = () => {
  const {
    inputValue, calculation, animatingStep, isCalculating, calculationHistory, showConfirmModal, showDeleteModal,
    handleCalculate, handleClear, confirmClear, handleInputChange, setInputValue, setShowConfirmModal,
    openDeleteModal, confirmDelete, setShowDeleteModal
  } = useCalculator();

  const copyResultToClipboard = () => {
    if (!calculation) return;
    const resultText = `digitsSum(${calculation.originalNumber}) = ${calculation.finalResult}\nExpresión: ${calculation.expression}`;
    navigator.clipboard.writeText(resultText)
      .then(() => toast.success(' Resultado copiado', { duration: 3000 }))
      .catch(() => toast.error('❌ Error al copiar', { duration: 2000 }));
  };

  const showInfo = () => {
    toast('ℹEsta calculadora muestra cómo se suman los dígitos de un número.', { duration: 5000 });
  };

  const loadExample = (example) => {
    setInputValue(example.input);
    toast.success(` Ejemplo cargado: ${example.description}`, { duration: 2000 });
  };

  const selectFromHistory = (input) => {
    setInputValue(input);
    toast.success(` Cálculo del historial cargado`, { duration: 2000 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900">
      <Toast />
      <ConfirmModal
        isOpen={showConfirmModal}
        onConfirm={confirmClear}
        onCancel={() => setShowConfirmModal(false)}
        title="Confirmar limpieza"
        message="¿Seguro que quieres limpiar todos los datos?"
      />
      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
        title="Confirmar eliminación"
        message="¿Estás seguro de que quieres eliminar esta entrada del historial?"
      />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header showInfo={showInfo} />
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3 space-y-6">
            <InputSection
              inputValue={inputValue}
              onChange={handleInputChange}
              onCalculate={handleCalculate}
              onClear={handleClear}
              isCalculating={isCalculating}
              hasCalculation={!!calculation}
            />
            <ExamplesGrid onLoadExample={loadExample} />
            {calculation && (
              <ResultsDisplay
                calculation={calculation}
                animatingStep={animatingStep}
                onCopyResult={copyResultToClipboard}
              />
            )}
          </div>
          <div className="xl:col-span-1">
            <HistorySidebar
              calculationHistory={calculationHistory}
              onSelectFromHistory={selectFromHistory}
              onDeleteItem={openDeleteModal}
            />
          </div>
        </div>
        <div className="text-center mt-12 text-gray-300">
          <p className="text-lg">Desarrollado con React y Tailwind CSS</p>
          <p className="text-sm mt-2">POR</p>
          <p className="text-lg font-bold mt-1">FERNANDO ANGEL GARCIA HERNANDEZ</p>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;