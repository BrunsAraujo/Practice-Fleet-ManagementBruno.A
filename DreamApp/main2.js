const readline = require('readline-sync'); //called readline-sync to create the user interaction to enter the X or 0 on the board

// I built a 2DArray while Creating a 3x3 game board
//Values, Data Types, and Operations
//Building Arrays
let board = [
  [' ', ' ', ' '],
  [' ', ' ', ' '],
  [' ', ' ', ' ']
];

// Here  I am printing the data contained in the 2D array to the console
//Values, Data Types, and Operations
const printBoard = () => {
  console.log('\n');
  board.forEach(row => console.log(row.join(' | ')));
  console.log('\n');
};

// This portion of the code will check all possible winner combinations, it stores the lines in one place and loops through them.
function checkWinner() {
  const lines = [

    // Rows
    [board[0][0], board[0][1], board[0][2]],
    [board[1][0], board[1][1], board[1][2]],
    [board[2][0], board[2][1], board[2][2]],
    // Columns
    [board[0][0], board[1][0], board[2][0]],
    [board[0][1], board[1][1], board[2][1]],
    [board[0][2], board[1][2], board[2][2]],
    // Diagonals
    [board[0][0], board[1][1], board[2][2]],
    [board[0][2], board[1][1], board[2][0]]
  ];
  //Pseudo Code: 
  //For each line on the board
  //compare the contents of each cell with an X
  //if it is equal return X
  //If it is equal return X
  //compare the line to an O
  //if it is equal return O
  //Control Structures and Logic
  //Working with Loops
  for (let line of lines) {
    //Values, Data Types, and Operations
    if (line.every(cell => cell === 'X')) return 'X';
    if (line.every(cell => cell === 'O')) return 'O';
  }
  return null;
}

// This portion of the code Checks for tie
//This function checks if the board if full
function isBoardFull() {
  return board.flat().every(cell => cell !== ' ');
}

// I used while loop in the body of the game for turns
//Pseudo Code:
//Make X the current player
//start an infinite loop
//print the board
//print player its your turn
//read the row number
//read the colum number
//test to see if the cell is empty
//if the cell is not empty complain
//if the cell is empty continue with the game
//assign the cell with the player mark
//check for the winner
//if there is a winner print the winner's name and stop the game
//if the board is full, printe there is a tie and stop the game.
//neither of the above, continue the game.
let currentPlayer = 'X';
//Control Structures and Logic
//Working with Loops
while (true) {
  printBoard();
  console.log(`Player ${currentPlayer}, your turn.`);

  let row = readline.questionInt('Enter row (0, 1, or 2): ');
  let col = readline.questionInt('Enter column (0, 1, or 2): ');

  if (board[row][col] !== ' ') {
console.log('\u{274C} That spot is taken. Try again.'); //Stringing Characters Together

    continue;
  }
//Using Arrays
  board[row][col] = currentPlayer;

  const winner = checkWinner();
  if (winner) {
    printBoard();
console.log(`\u{1F389} Player ${winner} wins!`); //used Unicode and string announcing which player wins
//  Stringing Characters Together
    break;
  } else if (isBoardFull()) {
    printBoard();
    console.log("\u{1F91D} It's a tie!"); // used Unicode and string announcing tie
    //Stringing Characters Together
    break;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}