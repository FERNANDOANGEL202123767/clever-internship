/**
 * Verifica si un string es un palíndromo
 * @param {string} inputStr - String a verificar
 * @returns {boolean} - True si es palíndromo, false en caso contrario
 */
export const isPalindrome = (inputStr) => {
  const normalized = inputStr.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
};

/**
 * Genera los pasos detallados del proceso de verificación
 * @param {string} inputStr - String original
 * @returns {Object} - Objeto con el resultado y los pasos
 */
export const analyzeString = (inputStr) => {
  const steps = [];
  const normalized = inputStr.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = normalized.split('').reverse().join('');
  const isEqual = normalized === reversed;

  steps.push({ id: 1, title: "String Original", content: `"${inputStr}"`, type: "input" });
  steps.push({ id: 2, title: "Normalizado", content: `"${normalized}"`, type: "process" });
  steps.push({ id: 3, title: "String Reverso", content: `"${reversed}"`, type: "process" });
  steps.push({ id: 4, title: "Comparación", content: `"${normalized}" ${isEqual ? '===' : '!=='} "${reversed}"`, type: "comparison" });
  steps.push({ id: 5, title: "Resultado", content: isEqual ? "¡ES UN PALÍNDROMO!" : "NO ES UN PALÍNDROMO", type: isEqual ? "success" : "error" });

  return { result: isEqual, steps, original: inputStr, normalized, reversed };
};