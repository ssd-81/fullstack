// func to add two nums 

function addNums(x, y){
    return x + y
}
 
let sumOne = addNums(1, 5);
console.log("0x1: ",sumOne);


// sum of number from 1 to n
function sumTillN(n){
    let temp = 0
    for(let i = 1; i <= n; i++) {
        temp += i;
    }
    return temp;
}
console.log("0x2: ", sumTillN(5));

// io heavy operations 
// reading from a file is an example of IO heavy operation 
// var a = readFile(a.txt) => reliance on OS
var a = "hi there"; // this is pretty easy for interpreter because no reliance on external system 
// in memory computation 


