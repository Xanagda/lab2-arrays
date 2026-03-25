// ============================================================
// Лабораторная работа №2
// Тема: Реализация базовых методов работы с массивами
// ============================================================


// ============================================================
// ЗАДАНИЕ 1.1 — Вывод массива в консоль
// ============================================================

/**
 * Выводит элементы массива в подробном формате.
 * Формат: "Element N: value X"
 *
 * @param {Array} array - Массив для вывода.
 * @returns {undefined}
 */
function printArray(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`Element ${i}: value ${array[i]}`);
  }
}

/**
 * Выводит элементы массива в кратком формате.
 * Формат: "N:  X"
 *
 * @param {Array} array - Массив для вывода.
 * @returns {undefined}
 */
function printArray1(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i}:  ${array[i]}`);
  }
}


// ============================================================
// ЗАДАНИЕ 1.2 — forEach
// ============================================================

/**
 * Выполняет переданный колбэк для каждого элемента массива.
 * Обход происходит слева направо. Ничего не возвращает.
 *
 * @param {Array}    array    - Исходный массив.
 * @param {function} callback - Функция обратного вызова: (element, index, array) => void
 * @returns {undefined}
 */
function forEach(array, callback) {
  for (let i = 0; i < array.length; i++) {
    callback(array[i], i, array);
  }
}


// ============================================================
// ЗАДАНИЕ 2 — map
// ============================================================

/**
 * Создаёт новый массив, содержащий результаты вызова колбэка
 * для каждого элемента исходного массива.
 * Длина результата равна длине исходного массива.
 *
 * @param {Array}    array    - Исходный массив.
 * @param {function} callback - Функция преобразования: (element, index, array) => *
 * @returns {Array} Новый массив с преобразованными элементами.
 */
function map(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}


// ============================================================
// ЗАДАНИЕ 3 — filter
// ============================================================

/**
 * Формирует новый массив из элементов,
 * для которых колбэк-предикат вернул true.
 * Длина результата может быть меньше или равна длине исходного.
 *
 * @param {Array}    array    - Исходный массив.
 * @param {function} callback - Предикат: (element, index, array) => boolean
 * @returns {Array} Отфильтрованный массив.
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


// ============================================================
// ЗАДАНИЕ 4 — find
// ============================================================

/**
 * Возвращает первый элемент массива, для которого колбэк вернул true.
 * Обход прекращается сразу после нахождения первого совпадения.
 * Если ни один элемент не подошёл — возвращает undefined.
 *
 * @param {Array}    array    - Исходный массив.
 * @param {function} callback - Предикат: (element, index, array) => boolean
 * @returns {*|undefined} Первый подходящий элемент или undefined.
 */
function find(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return array[i];
    }
  }
  return undefined;
}


// ============================================================
// ЗАДАНИЕ 5 — some
// ============================================================

/**
 * Проверяет, есть ли в массиве хотя бы один элемент,
 * удовлетворяющий условию. Останавливается при первом совпадении.
 *
 * @param {Array}    array    - Исходный массив.
 * @param {function} callback - Предикат: (element, index, array) => boolean
 * @returns {boolean} true, если хотя бы один элемент подходит, иначе false.
 */
function some(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (callback(array[i], i, array)) {
      return true;
    }
  }
  return false;
}


// ============================================================
// ЗАДАНИЕ 6 — every
// ============================================================

/**
 * Проверяет, удовлетворяют ли все элементы массива условию.
 * Останавливается при первом несоответствии.
 *
 * @param {Array}    array    - Исходный массив.
 * @param {function} callback - Предикат: (element, index, array) => boolean
 * @returns {boolean} true, если все элементы подходят, иначе false.
 */
function every(array, callback) {
  for (let i = 0; i < array.length; i++) {
    if (!callback(array[i], i, array)) {
      return false;
    }
  }
  return true;
}


// ============================================================
// ЗАДАНИЕ 7 — reduce (дополнительное)
// ============================================================

/**
 * Последовательно обрабатывает элементы массива,
 * накапливая результат в аккумуляторе.
 *
 * Если initialValue не передан:
 *   - первый элемент становится начальным значением аккумулятора
 *   - обход начинается со второго элемента
 *   - для пустого массива возвращает undefined
 *
 * Если initialValue передан:
 *   - аккумулятор инициализируется этим значением
 *   - обход начинается с первого элемента
 *
 * @param {Array}    array          - Исходный массив.
 * @param {function} callback       - Функция: (accumulator, element, index, array) => *
 * @param {*}        [initialValue] - Начальное значение аккумулятора (необязательно).
 * @returns {*} Итоговое значение аккумулятора.
 */
function reduce(array, callback, initialValue) {
  if (array.length === 0 && arguments.length < 3) {
    return undefined;
  }

  let accumulator;
  let startIndex;

  if (arguments.length >= 3) {
    accumulator = initialValue;
    startIndex  = 0;
  } else {
    accumulator = array[0];
    startIndex  = 1;
  }

  for (let i = startIndex; i < array.length; i++) {
    accumulator = callback(accumulator, array[i], i, array);
  }

  return accumulator;
}


// ============================================================
// ТЕСТЫ
// ============================================================

console.log('=== printArray ===');
printArray(['яблоко', 'банан', 'вишня']);

console.log('=== printArray1 ===');
printArray1(['яблоко', 'банан', 'вишня']);

console.log('=== forEach ===');
forEach([10, 20, 30], (element, index) => {
  console.log(`Element: ${element}, Index: ${index}`);
});

console.log('=== map ===');
const numbers = [1, 2, 3, 4, 5];
console.log(map(numbers, (el) => el * el));
console.log(map(numbers, (el) => el * 2));

console.log('=== filter ===');
const nums = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(filter(nums, (el) => el % 2 === 0));
console.log(filter(nums, (el) => el > 5));

console.log('=== find ===');
console.log(find(numbers, (el) => el % 2 === 0));
console.log(find(numbers, (el) => el > 3));
console.log(find(numbers, (el) => el > 10));

console.log('=== some ===');
console.log(some(numbers, (el) => el > 4));
console.log(some(numbers, (el) => el > 10));
console.log(some(numbers, (el) => el % 2 === 0));

console.log('=== every ===');
console.log(every([2, 4, 6], (el) => el % 2 === 0));
console.log(every([1, 2, 3], (el) => el % 2 === 0));
console.log(every([10, 20, 30], (el) => el > 5));

console.log('=== reduce ===');
console.log(reduce(numbers, (acc, el) => acc + el, 0));
console.log(reduce(numbers, (acc, el) => acc * el));
console.log(reduce([], (acc, el) => acc + el));