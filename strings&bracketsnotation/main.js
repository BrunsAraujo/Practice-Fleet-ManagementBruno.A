const readline = require(`readline-sync`);
let name = readline.question(`What is your name?`);
console.log((`Hello`)+name+(`Welcomme to Lumber R US.`));
const input = require(`readline-sync`);
let twoByFours = input.questionInt(`How many two by fours can I get you today:`);
let typeOfWood = readline.question(`What type of wood do you prefer?`);
let woodInitial = typeOfWood [0];
console.log((`Does`) + typeOfWood +(`name starts with:`) + woodInitial +(`?`)); 
