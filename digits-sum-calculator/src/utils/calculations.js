/**
 * Función principal para calcular la suma de dígitos de un número entero
 * @param {number|string} inputInt - El número del cual se calculará la suma de dígitos
 * @returns {number} - La suma de todos los dígitos
 */
export const digitsSum = (inputInt) => {
  const numStr = Math.abs(parseInt(inputInt)).toString();
  return numStr
    .split('')
    .map(digit => parseInt(digit))
    .reduce((sum, digit) => sum + digit, 0);
};

/**
 * Función para obtener los pasos detallados del cálculo
 * @param {number|string} inputInt - El número a procesar
 * @returns {Object} - Objeto con los pasos y el resultado
 */
export const getCalculationSteps = (inputInt) => {
  const numStr = Math.abs(parseInt(inputInt)).toString();
  const digits = numStr.split('').map(digit => parseInt(digit));
  const steps = [];
  let runningSum = 0;
  
  digits.forEach((digit, index) => {
    runningSum += digit;
    steps.push({
      step: index + 1,
      digit,
      operation: index === 0 ? `${digit}` : `${steps[index - 1].runningSum} + ${digit}`,
      runningSum,
      isLast: index === digits.length - 1
    });
  });
  
  return {
    originalNumber: inputInt,
    digits,
    steps,
    finalResult: runningSum,
    expression: digits.join(' + ')
  };
};

/**
 * Valida si la entrada es un número válido
 * @param {string} value - Valor a validar
 * @returns {boolean} - Si es válido o no
 */
export const isValidNumber = (value) => {
  return value !== '' && !isNaN(value) && /^-?\d+$/.test(value);
};