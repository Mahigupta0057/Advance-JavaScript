//swap two numbers using a temporary variable
let a = 10;
let b = 20;
let temp;

temp = a;
a = b;
b = temp;

console.log("a =", a);
console.log("b =", b);

// Simple function to print hello world
function helloWorld() {
    console.log("Hello World");
}

helloWorld();



//function using parenthesis and arrow function
const add = (x, y) => {
    return x + y;
};

console.log(add(5, 10));


// hello world using a function expression
const printHello = function() {
    console.log("Hello World ");
};
printHello();

// hello world using setTimeout function(Macrotask)
setTimeout(() => {
    console.log("Hello World after 2 seconds");
}, 2000);






console.log("start");
SetTimeout(hello(), 2000);
Promise.resolve().then(() => {
    console.log("Promise resolved");
}
)
log("end");



//application of java is netflix,uber,NASA etc

