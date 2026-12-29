// A. Destructuring
const student = {
    name: "Keerthi",
    marks: 85
};

const { name, marks } = student;

console.log(name, marks);


// B. Spread operator
const arr1 = [10, 20, 30];
const arr2 = [40, 50, 60];

const result = [...arr1, ...arr2];

console.log(result);


// C. Copy an object
const student1 = {
    name: "Keerthi",
    age: 21
};

const copyStudent = { ...student1 };

copyStudent.age = 22;

console.log(student1);
console.log(copyStudent);


// D. Optional chaining
const user = {
    address: {
        city: "Hyderabad"
    }
};

const city = user?.address?.city ?? "Unknown";

console.log(city);


// E. Function
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));