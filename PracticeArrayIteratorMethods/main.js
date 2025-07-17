//TASK 1
let cities = ["Washington", "Barcelona", "Philadelphia", "Fairfax", "Recife"];

cities.forEach(city => {
  console.log(city.toUpperCase());
});
//TASK 2
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);
// Output:
// [1, 4, 9, 16, 25]

//TASK 3
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);

// Output:
// [85, 90, 100]

//TASK 4
let favoriteFood = ["hamburger", "salad", "fries", "lazagna", "roasted corn", "steak"];

let firstLongName = favoriteFood.find(food => food.length > 4);
let indexLongName = favoriteFood.findIndex(food => food.length > 4);

console.log(firstLongName);  
console.log(indexLongName);