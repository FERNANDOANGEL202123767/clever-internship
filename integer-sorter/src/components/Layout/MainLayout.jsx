import { useSorter } from '../../hooks/useSorter';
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
    input, setInput, result, history, showSteps, loading, showConfirmModal, showDeleteModal,
    sort, reset, clearHistory, setShowConfirmModal, openDeleteModal, confirmDelete, setShowDeleteModal
  } = useSorter();

  const handleSelectExample = (exampleText) => {
    setInput(exampleText);
    toast.success(`📝 Ejemplo "${exampleText}" cargado`, { id: 'example', duration: 2000 });
  };

  const selectFromHistory = (input) => {
    setInput(input);
    toast.success(`🕒 Entrada del historial cargada`, { id: 'history', duration: 2000 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900">
      <Toast />
      <ConfirmModal
        isOpen={showConfirmModal}
        onConfirm={clearHistory}
        onCancel={() => setShowConfirmModal(false)}
        title="Limpiar Historial"
        message="¿Estás seguro de que quieres eliminar todo el historial? Esta acción no se puede deshacer."
      />
      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
        title="Confirmar eliminación"
        message="¿Estás seguro de que quieres eliminar esta entrada del historial?"
      />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Header />
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3 space-y-6">
            <InputSection
              input={input}
              setInput={setInput}
              onSort={sort}
              onReset={reset}
              loading={loading}
            />
            <ExamplesGrid onSelectExample={handleSelectExample} />
            <ResultsDisplay result={result} showSteps={showSteps} />
          </div>
          <div className="xl:col-span-1">
            <HistorySidebar
              history={history}
              onClearHistory={() => setShowConfirmModal(true)}
              onDeleteItem={openDeleteModal}
              onSelectFromHistory={selectFromHistory}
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