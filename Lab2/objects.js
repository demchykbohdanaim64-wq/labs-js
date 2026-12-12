'use strict';

const fn = () => {
  const obj1 = { name: 'Marcus' };
  let obj2 = { name: 'Marcus' };

  // Поле об'єкта можна змінити в обох випадках,
  // бо const забороняє лише міняти саме посилання, а не вміст об'єкта
  obj1.name = 'Julius';
  obj2.name = 'Julius';

  // Нове посилання можна записати лише в let.
  // obj1 = { name: 'Nero' }; // помилка: TypeError, бо obj1 це const
  obj2 = { name: 'Nero' };

  return { obj1, obj2 };
};

const createUser = (name, city) => ({ name, city });

console.log(fn());
console.log(createUser('Marcus Aurelius', 'Roma'));
