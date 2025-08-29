import { useState } from 'react';
import { analyzeString } from '../utils/palindrome';
import toast from 'react-hot-toast';

export const usePalindrome = () => {
  const [input, setInput] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [showSteps, setShowSteps] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState(null);

  const calculate = async () => {
    if (!input.trim()) {
      toast.error('❌ Por favor, ingresa un texto válido', { id: 'error', duration: 3000, position: 'top-center' });
      return;
    }
    toast.loading('🔄 Analizando...', { id: 'analyzing', position: 'top-center' });
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    const result = analyzeString(input.trim());
    setAnalysis(result);
    setShowSteps(true);
    setHistory(prev => [{
      id: Date.now(),
      input: input.trim(),
      result: result.result,
      timestamp: new Date().toLocaleString()
    }, ...prev.slice(0, 9)]);
    setLoading(false);
    toast.dismiss('analyzing');
    toast.success(` ¡Análisis completado! ${result.result ? 'Es un palíndromo' : 'No es un palíndromo'}`, { id: 'success', duration: 4000 });
  };

  const reset = () => {
    setInput('');
    setAnalysis(null);
    setShowSteps(false);
    toast.success(' Datos limpiados', { id: 'reset', duration: 2000 });
  };

  const clearHistory = () => {
    setHistory([]);
    toast.success(' Historial limpiado', { id: 'clear-history', duration: 2000 });
    toast.dismiss('clear-history');
  };

  const deleteHistoryItem = (id) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    toast.success(' Entrada de historial eliminada', { id: 'delete-item', duration: 2000 });
    toast.dismiss('delete-item');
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
    input, setInput, analysis, history, showSteps, loading, showConfirmModal, showDeleteModal,
    calculate, reset, clearHistory, setShowConfirmModal, openDeleteModal, confirmDelete, setShowDeleteModal
  };
};