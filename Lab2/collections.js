'use strict';

// 1. Телефонна книга у вигляді масиву об'єктів
const phoneBook = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Julius Caesar', phone: '+380441112233' },
  { name: 'Nero', phone: '+380443334455' },
];

const findPhoneByName = (name) => {
  for (const person of phoneBook) {
    if (person.name === name) return person.phone;
  }
  return undefined;
};

// 2. Телефонна книга у вигляді хеш-таблиці (довідника)
const hash = {
  'Marcus Aurelius': '+380445554433',
  'Julius Caesar': '+380441112233',
  Nero: '+380443334455',
};

const findPhoneByName2 = (name) => hash[name];

console.log(findPhoneByName('Julius Caesar'));
console.log(findPhoneByName2('Julius Caesar'));
console.log(findPhoneByName('Unknown'));
console.log(findPhoneByName2('Unknown'));
