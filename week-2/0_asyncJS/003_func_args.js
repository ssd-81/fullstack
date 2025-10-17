
// create a multiply function that essentially uses another function add to perform computation
function multiply(a, b){
    product = 0
    for(let i = 0; i < b; i ++){
        product = add(a, product);
    }
    return product 
}

function add(a, b){
    return a + b
}

let prod = multiply(5, 7);
// console.log(prod);


// functional arguments: use a function as an argument to another function

// write a function that gives an operator function to perform on two numbers
function doOperation(a, b, operation){
    console.log("output: ", operation(a, b))
}

doOperation(5, 7, function(a, b) {
    return 0
})