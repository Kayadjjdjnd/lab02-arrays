/**
 * Выводит элементы массива в консоль в формате "Element N: value X"
 * @param {Array} array - исходный массив
 */
function printArray(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`Element ${i}: value ${array[i]}`);
  }
}

/**
 * Выводит элементы массива в консоль в формате "N: X"
 * @param {Array} array - исходный массив
 */
function printArray1(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i}: ${array[i]}`);
  }
}

/**
 * Выполняет колбэк для каждого элемента массива
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (element, index, array)
 * @returns {undefined}
 */
function forEach(array, callback) {
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}

/**
 * Создаёт новый массив из результатов вызова колбэка для каждого элемента
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (element, index, array)
 * @returns {Array} новый массив
 */
function map(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}

/**
 * Создаёт новый массив из элементов, для которых колбэк вернул true
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (element, index, array)
 * @returns {Array} отфильтрованный массив
 */
function filter(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }
  return result;
}

/**
 * Возвращает первый элемент, для которого колбэк вернул true
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (element, index, array)
 * @returns {*} найденный элемент или undefined
 */
function find(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return array[i];
    }
  }
  return undefined;
}

/**
 * Проверяет, есть ли хотя бы один элемент, для которого колбэк вернул true
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (element, index, array)
 * @returns {boolean}
 */
function some(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return true;
    }
  }
  return false;
}

/**
 * Проверяет, все ли элементы массива удовлетворяют условию колбэка
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (element, index, array)
 * @returns {boolean}
 */
function every(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (!callback(array[i], i, array)) {
      return false;
    }
  }
  return true;
}

/**
 * Последовательно обрабатывает элементы массива, накапливая результат
 * @param {Array} array - исходный массив
 * @param {Function} callback - функция вида (accumulator, element, index, array)
 * @param {*} [initialValue] - начальное значение аккумулятора (необязательно)
 * @returns {*} итоговое значение аккумулятора
 */
function reduce(array, callback, initialValue) {
  if (array.length === 0 && initialValue === undefined) {
    return undefined;
  }

  let accumulator;
  let startIndex;

  if (initialValue !== undefined) {
    accumulator = initialValue;
    startIndex = 0;
  } else {
    accumulator = array[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }

  return accumulator;
}

// ===== ТЕСТЫ =====

console.log("=== printArray ===");
printArray([10, 20, 30]);

console.log("=== printArray1 ===");
printArray1([10, 20, 30]);

console.log("=== forEach ===");
forEach([1, 2, 3], (element, index) => {
  console.log(`Element: ${element}, Index: ${index}`);
});

console.log("=== map ===");
const squared = map([1, 2, 3], (element) => element * element);
console.log(squared); // [1, 4, 9]

console.log("=== filter ===");
const evenNumbers = filter([1, 2, 3, 4, 5], (element) => element % 2 === 0);
console.log(evenNumbers); // [2, 4]

console.log("=== find ===");
const firstEven = find([1, 2, 3, 4, 5], (element) => element % 2 === 0);
console.log(firstEven); // 2

console.log("=== some ===");
const hasEven = some([1, 2, 3, 4, 5], (element) => element % 2 === 0);
console.log(hasEven); // true

console.log("=== every ===");
const allEven = every([2, 4, 6], (element) => element % 2 === 0);
console.log(allEven); // true

console.log("=== reduce ===");
const sum = reduce([1, 2, 3, 4, 5], (accumulator, element) => accumulator + element, 0);
console.log(sum); // 15