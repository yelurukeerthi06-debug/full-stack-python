//1//
function employee(name, salary, department) {
    console.log("Employee Name: " + name);
    console.log("Employee Salary: " + salary);
    console.log("Employee Department: " + department);
}
employee("John Doe", 50000, "Engineering");
//2//
function calculatefinalbill(amount,gst=18){
    let tax=amount*gst/100;
    let total=amount+tax;
    return total;
}
console.log(calculatefinalbill(1000));
//3//
function average(a,b,c=10){
    return (a+b+c)/3;
}
console.log(average(10,20,30));
//4//
function display(name="Keerthi"){
    console.log(name);
}
display();
display("undefined");
display("null");
//5//
function product(name,quantity){
    console.log("Product Name: " + name);
    console.log("Product Quantity: " + quantity);
}
product("Laptop", );
product("Mobile", 5);
product("Tablet", 10);
//function expression//
//1//
const factorial = function(n){
    let fact=1;
    for(let i=1;i<=n;i++){
        fact=fact*i;
}
    return fact;
};
console.log(factorial(5));
//2//
const count=function(str){
    let count=0;
    for(let i=0;i<str.length;i++){
        if(str[i]==='a' || str[i]==='e' || str[i]==='i' || str[i]==='o' || str[i]==='u'){
            count++;
        }
}
    return count;
};
console.log(count("Hello World"));