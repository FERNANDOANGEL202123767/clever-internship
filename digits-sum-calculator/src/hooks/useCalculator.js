import { useState } from 'react';
import { getCalculationSteps, isValidNumber } from '../utils/calculations';
import toast from 'react-hot-toast';

export const useCalculator = () => {
  const [inputValue, setInputValue] = useState('');
  const [calculation, setCalculation] = useState(null);
  const [animatingStep, setAnimatingStep] = useState(-1);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationHistory, setCalculationHistory] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteItemId, setDeleteItemId] = useState(null);

  const handleCalculate = async () => {
    if (!isValidNumber(inputValue)) {
      toast.error('❌ Por favor, ingresa un número válido', { duration: 3000, position: 'top-center' });
      return;
    }
    toast.loading('Calculando...', { id: 'calculating', position: 'top-center' });
    setIsCalculating(true);
    const result = getCalculationSteps(inputValue);
    setCalculation(result);
    setCalculationHistory(prev => [{
      id: Date.now(),
      input: inputValue,
      result: result.finalResult,
      timestamp: new Date().toLocaleTimeString()
    }, ...prev.slice(0, 9)]);
    for (let i = 0; i < result.steps.length; i++) {
      setAnimatingStep(i);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    setAnimatingStep(-1);
    setIsCalculating(false);
    toast.success(` ¡Cálculo completado! Resultado: ${result.finalResult}`, { id: 'calculating', duration: 4000 });
  };

  const handleClear = () => setShowConfirmModal(true);

  const confirmClear = () => {
    setInputValue('');
    setCalculation(null);
    setAnimatingStep(-1);
    setShowConfirmModal(false);
    toast.success(' Datos limpiados', { duration: 2000 });
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^-?\d+$/.test(value)) {
      setInputValue(value);
      if (value && value.length > 10) {
        toast('⚠️ Número largo, el cálculo podría ser lento', { duration: 3000 });
      }
    } else {
      toast.error('❌ Solo números enteros', { duration: 2000 });
    }
  };

  const deleteHistoryItem = (id) => {
    setCalculationHistory(prev => prev.filter(item => item.id !== id));
    toast.success(' Entrada de historial eliminada', { duration: 2000 });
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
    inputValue, calculation, animatingStep, isCalculating, calculationHistory, showConfirmModal, showDeleteModal,
    handleCalculate, handleClear, confirmClear, handleInputChange, setInputValue, setCalculationHistory, setShowConfirmModal,
    openDeleteModal, confirmDelete, setShowDeleteModal
  };
};