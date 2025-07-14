const readlineSync = require('readline-sync');

let password;
let isValid = false;

do {
  password = readlineSync.question("Enter your password: ");
  isValid = true; // assume valid until proven otherwise

  if (password.length < 8) {
    console.log("Password must be at least 8 characters long.");
    isValid = false;
  }

  let hasUppercase = false;
  let hasNumber = false;

  for (let i = 0; i < password.length; i++) {
    let char = password[i];

    if (char >= 'A' && char <= 'Z') {
      hasUppercase = true;
    }

    if (!isNaN(char) && char !== ' ') {
      hasNumber = true;
    }
  }

  if (!hasUppercase) {
    console.log("Password must contain at least one uppercase letter.");
    isValid = false;
  }

  if (!hasNumber) {
    console.log("Password must contain at least one number.");
    isValid = false;
  }

} while (!isValid);

console.log("Password accepted.");
