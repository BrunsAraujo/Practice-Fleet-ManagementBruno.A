let homeworkArraySeven = Array(7)
let filledHomeworkArraySeven = homeworkArraySeven.fill("Hello");
homeworkArraySeven.fill("hi",2,5);
console.log(homeworkArraySeven);

let partySeats = Array(5)
for (let i = 0; i < partySeats.length; i++) {
  partySeats[i] = i * 10;
}

console.log(partySeats);

//output: [
//  'Hello', 'Hello',
//  'hi',    'hi',
//  'hi',    'Hello',
//  'Hello'
//]

//[ 0, 10, 20, 30, 40 ]