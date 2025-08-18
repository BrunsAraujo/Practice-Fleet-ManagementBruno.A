const calculator = require("readline-sync");

// Absolute Value
function calcAbsoluteValue(num) {
  return Math.abs(num);
}

console.log("Absolute Value of -53.41:", calcAbsoluteValue(-53.41)); // 53.41


// Power Calculation
function power(base, exponent) {
  return Math.pow(base, exponent);
}
console.log("3 raised to the power of 2:", power(3, 2)); // 9

// Square Root
function whatSquareRoot(num) {
  return Math.sqrt(num);
}
console.log("Square root of 196:", whatSquareRoot(196)); // 14


// Max and Min Finder
function locateMaxMin(numbers) {
  return {
    max: Math.max(...numbers),
    min: Math.min(...numbers)
  };
}

console.log("Max and Min of [5, 26, 36, 0.3, -15]: ", locateMaxMin([5, 26, 36, 0.3, -15])); // { max: 36, min: -15 }


// Random Integer Generator (inclusive)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Random number between 1 and 30:", randomInt(1, 30)); // e.g. 21


// Rounding
function changeToRound() {
    let num = calculator.question('Enter a number: ');
    let decimalNumber = calculator.questionInt('Enter a number: ');
    const toRound = Math.pow(10, decimalNumber);
return Math.round(num * toRound) / toRound;
}
console.log(changeToRound());

