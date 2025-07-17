//TASK 1
let orders = [
    ["Latte", "Tea", "Expresso"],//drink orders
     ["Croissant", "Muffin", "Bagel"]]; //pastry orders

//TASK2
console.log("Number of Drinks:", orders[0].length);
console.log("Number of Pastries:", orders[1].length)

//TASK3
console.log("First Drink:",orders[0][0]);
console.log("First Pastry:",orders[1][0]);
console.log("Last pastry:", orders[1][2]); 
console.log("Second drink:", orders[0][1]);
console.log("Middle pastry:", orders[1][1]);
console.log("Third drink:", orders[0][2]);


//TASK4
let row = 0;
let item = 1;
console.log("Selected Order:", orders[row][item]);

//TASK 5
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink item:", orders[0][i]);
}

//TASK 6
orders[0].push("Flat White");
console.log("Updated number of drinks:", orders[0].length);

let newDrinkIndex = orders[0].length - 1;
let newPastryIndex = 0;
console.log("New drink added:", orders[0][newDrinkIndex]);
console.log("Selected pastry:", orders[1][newPastryIndex]);

