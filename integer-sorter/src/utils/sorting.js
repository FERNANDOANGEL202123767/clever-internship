/**
 * Valida si la cadena de entrada es una lista válida de enteros separados por comas
 * @param {string} inputStr - Cadena de entrada
 * @returns {boolean} - Verdadero si es válido, falso en caso contrario
 */
export const isValidInput = (inputStr) => {
    if (!inputStr.trim()) return false;
    const nums = inputStr.split(',').map(n => n.trim());
    return nums.every(num => /^-?\d+$/.test(num));
};

/**
 * Realiza el ordenamiento burbuja y retorna un nuevo arreglo ordenado con los pasos
 * @param {number[]} inputArray - Arreglo de enteros
 * @returns {Object} - Arreglo ordenado y pasos
 */
export const integerSort = (inputArray) => {
    const arr = [...inputArray]; // Crear una copia para no modificar el original
    const steps = [];
    let swapCount = 0;

    // Paso 1: Arreglo original
    steps.push({
        id: 1,
        title: "Array Original",
        content: `[${arr.join(', ')}]`,
        type: "input"
    });

    // Ordenamiento burbuja
    for (let i = 0; i < arr.length - 1; i++) {
        let swapped = false;
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                // Intercambio
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
                swapCount++;
                steps.push({
                    id: steps.length + 1,
                    title: `Paso ${swapCount}: Intercambio`,
                    content: `Intercambiar ${arr[j]} y ${arr[j + 1]} en posiciones ${j} y ${j + 1}: [${arr.join(', ')}]`,
                    type: "process"
                });
            }
        }
        if (!swapped) break; // Optimización: detener si no hay intercambios
    }

    // Resultado final
    steps.push({
        id: steps.length + 1,
        title: "Resultado Final",
        content: `[${arr.join(', ')}]`,
        type: "success"
    });

    return {
        sortedArray: arr,
        steps,
        originalArray: inputArray
    };
};

/**
 * Parsea la cadena de entrada y la ordena
 * @param {string} inputStr - Cadena de enteros separados por comas
 * @returns {Object} - Resultado del ordenamiento o error
 */
export const sortString = (inputStr) => {
    if (!isValidInput(inputStr)) {
        return { error: true, message: "Entrada inválida: Ingresa números enteros separados por comas" };
    }
    const inputArray = inputStr.split(',').map(n => parseInt(n.trim()));
    return integerSort(inputArray);
};