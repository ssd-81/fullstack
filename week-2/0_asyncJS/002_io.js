
// this line is importing the fs library
const fs = require("fs");

const contents = fs.readFileSync("a.txt", "utf-8");
// console.log("contents of the file\n", contents)

// code to read content from two files 
const contentsB = fs.readFileSync("b.txt", "utf-8");
console.log("A:" , contents);
console.log("B:" , contentsB);
