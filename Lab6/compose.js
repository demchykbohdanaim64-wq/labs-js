'use strict';

const compose = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new Error('compose: all arguments must be functions');
    }
  }

  const handlers = [];

  const composed = (x) => {
    try {
      // Функції виконуються справа наліво
      return fns.reduceRight((acc, fn) => fn(acc), x);
    } catch (error) {
      for (const handler of handlers) handler(error);
      return undefined;
    }
  };

  composed.on = (name, handler) => {
    if (name === 'error') handlers.push(handler);
    return composed;
  };

  return composed;
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

const f = compose(inc, twice, cube);
console.log(f(5));

const bad = compose(inc, () => {
  throw new Error('Something went wrong');
}, cube);

bad.on('error', (e) => {
  console.log('Caught:', e.message);
});

console.log(bad(5));
