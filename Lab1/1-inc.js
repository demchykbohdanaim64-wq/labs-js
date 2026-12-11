'use strict';

// 1. Скаляр передається за значенням: a не змінюється
const inc = (n) => n + 1;

const a = 5;
const b = inc(a);
console.dir({ a, b });

// 2. Об'єкт передається за посиланням: змінюється оригінал
const incObj = (num) => {
  num.n++;
};

const obj = { n: 5 };
incObj(obj);
console.dir(obj);
