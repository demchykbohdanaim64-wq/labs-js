'use strict';

const data = [
  true, 'hello', 5, 12, -200, false, false, 'word',
  3.14, '', 100n, undefined, null, { x: 1 }, [1, 2], () => {},
];

const result = {};

for (const item of data) {
  const type = typeof item;
  if (type in result) result[type]++;
  else result[type] = 1;
}

console.dir(result);
