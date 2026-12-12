'use strict';

// 1. Цикл for
const sumFor = (...args) => {
  let result = 0;
  for (let i = 0; i < args.length; i++) {
    result += args[i];
  }
  return result;
};

// 2. Цикл for..of
const sumForOf = (...args) => {
  let result = 0;
  for (const value of args) {
    result += value;
  }
  return result;
};

// 3. Цикл while
const sumWhile = (...args) => {
  let result = 0;
  let i = 0;
  while (i < args.length) {
    result += args[i];
    i++;
  }
  return result;
};

// 4. Цикл do..while
// Перевіряємо довжину заздалегідь, щоб sum() без аргументів повертала 0
const sumDoWhile = (...args) => {
  if (args.length === 0) return 0;
  let result = 0;
  let i = 0;
  do {
    result += args[i];
    i++;
  } while (i < args.length);
  return result;
};

// 5. Метод Array.prototype.reduce()
const sumReduce = (...args) => args.reduce((acc, value) => acc + value, 0);

const functions = [sumFor, sumForOf, sumWhile, sumDoWhile, sumReduce];

for (const sum of functions) {
  console.log(
    sum.name,
    sum(1, 2, 3),
    sum(0),
    sum(),
    sum(1, -1, 1),
    sum(10, -1, -1, -1),
  );
}
