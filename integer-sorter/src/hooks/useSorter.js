import { useState } from 'react';
import { sortString } from '../utils/sorting';
import toast from 'react-hot-toast';

export const useSorter = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [showSteps, setShowSteps] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState(null);

  const sort = async () => {
    if (!input.trim()) {
      toast.error('❌ Por favor, ingresa números separados por comas', { id: 'error', duration: 3000, position: 'top-center' });
      return;
    }
    toast.loading('🔄 Ordenando...', { id: 'sorting', position: 'top-center' });
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    const sortResult = sortString(input.trim());
    if (sortResult.error) {
      toast.error(sortResult.message, { id: 'error', duration: 3000 });
      setLoading(false);
      return;
    }
    setResult(sortResult);
    setShowSteps(true);
    setHistory(prev => [{
      id: Date.now(),
      input: input.trim(),
      result: sortResult.sortedArray.join(', '),
      timestamp: new Date().toLocaleString()
    }, ...prev.slice(0, 9)]);
    setLoading(false);
    toast.dismiss('sorting');
    toast.success(`¡Ordenamiento completado! [${sortResult.sortedArray.join(', ')}]`, { id: 'success', duration: 4000 });
  };

  const reset = () => {
    setInput('');
    setResult(null);
    setShowSteps(false);
    toast.success(' Datos limpiados', { id: 'reset', duration: 2000 });
  };

  const clearHistory = () => {
    setHistory([]);
    toast.success(' Historial limpiado', { id: 'clear-history', duration: 2000 });
  };

  const deleteHistoryItem = (id) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    toast.success(' Entrada de historial eliminada', { id: 'delete-item', duration: 2000 });
  };

  const openDeleteModal = (id) => {
    setDeleteItemId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (deleteItemId !== null) {
      deleteHistoryItem(deleteItemId);
      setShowDeleteModal(false);
      setDeleteItemId(null);
    }
  };

  return {
    input, setInput, result, history, showSteps, loading, showConfirmModal, showDeleteModal,
    sort, reset, clearHistory, setShowConfirmModal, openDeleteModal, confirmDelete, setShowDeleteModal
  };
};