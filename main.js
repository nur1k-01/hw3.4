

function filterNames(arr) {
  return arr.filter(name => name.length <= 5);
}

const names = ['Евдоким','Ivan', 'Игнат', 'Denis '];
console.log(filterNames(names));


function cubeNumbers(arr) {
  return arr.map(num => {
    if (num % 3 === 0 && num % 5 === 0) {
      return 0;
    }
    return num ** 3;
  });
}

const nums = [7, 8, 15, 30, 2];
console.log(cubeNumbers(nums));


function wordLengths(arr) {
  return arr.map(word => word.length);
}

const words = ['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень'];
console.log(wordLengths(words));


function wrapDiv(arr) {
  return arr.map(num => `<div>${num}</div>`);
}

const numbers = [1, 2, 3, 4, 5];
console.log(wrapDiv(numbers));


function evenLengthStrings(arr) {
  return arr.filter(str => str.length % 2 === 0);
}

const strings = ['ab', 'abc', 'abcd'];
console.log(evenLengthStrings(strings));