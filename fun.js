
//function without parameter//
function greet(){
    console.log("Hello Harika");
}
greet();
function welcome(){
    console.log("Welcome to JavaScript");
}
welcome();
function add(){
   
    console.log(40+60);
}
add();
//function with parameter//

function sum(a,b){
    console.log(a + b);
}
sum(10, 20);
function square(num){

    console.log(num * num);
}
square(5);
//function with return value//
function multiply(a,b){
    return a * b;
}
let result = multiply(5, 10);
console.log(result);
function isEligible(age){
    if(age >= 18){
        return "Eligible";
    }else{
        return "Not Eligible";
    }
}
console.log(isEligible(20));
console.log(isEligible(15));
function calculateTotal(price, quantity){
    return price * quantity;
}
let total = calculateTotal(100, 5);
console.log(total);
function findEven(num){
    if(num % 2 === 0){
        return true;
    }else{
        return false;
    }
}
console.log(findEven(4));
console.log(findEven(7));