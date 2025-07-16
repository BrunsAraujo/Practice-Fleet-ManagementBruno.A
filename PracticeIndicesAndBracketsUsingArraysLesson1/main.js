//TASK1
let bookList = [
    ["Jurasic Park", "World Without End", "Menace"],
    ["Treading the Needle", "Gone with the Wind", "Murderbot"],
    ["Wayward Pines", "Wayward", "Upgrade"] 
];
//TASK 2
console.log("Booklist First Row:", bookList[0][0],bookList [0][1]),bookList[0][2];
console.log("Booklist Second Row:", bookList[1][0], bookList[1][1], bookList[1][2]);
console.log("Booklist Third Row:", bookList[2][0], bookList[2][1], bookList[2][2]);

//TASK 3
for(let row = 0; row < bookList.length; row++){
for(let item = 0; item < bookList[row].length;item++){
    console.log(bookList[row][item]);
    }
}
//TASK 4
console.log("Items on the second shelf:");
for (let item = 0; item < bookList[1].length; item++) {
  console.log(bookList[1][item]);
}