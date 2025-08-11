function reverseString(str) {
    if (str.length === 1) { //base case when string has only one character
        return str;
    }
    return str[str.length - 1] + reverseString(str.slice(0, -1));//recursive case
    //takes the last character of the string: str{str.length - 1}
    //then concatenates and calls the variable on the remainder of the string reverseString(str.slice(0,-1))
    //combine them and build the reversed string
}

//tests:
console.log(reverseString("a"));
console.log(reverseString("ab"));
console.log(reverseString("Hello"));
console.log(reverseString("pastrami"));
console.log(reverseString("Lonely Tylenol"));