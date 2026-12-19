// const {calculate_area,calculate_perimeter} = require('./main')
// console.log(calculate_area(1));
// console.log(calculate_perimeter(1));

// import isVote from './esm.js'
// console.log(isVote(24))



function greet(){
    console.log("Hello World");
}
greet();



function calculate_area(radius){
    return 3.14*radius*radius
}
const area = calculate_area(1);
console.log(area);



function calculate_perimeter(radius){
    return 2*3.14*radius
}   
const perimeter = calculate_perimeter(1);
console.log(perimeter);


//to export function using commonjs
module.exports ={calculate_area,calculate_perimeter}