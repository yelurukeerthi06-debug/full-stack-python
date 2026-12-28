//main
let marks=[85,45,90,70,60,95,25]
console.log(marks);
//map
let updatedMarks = marks.map(mark => mark + 5);

console.log(updatedMarks);
//filter
let passedStudents = marks.filter(mark => mark >= 60);

console.log(passedStudents);

//reduce
let total = marks.reduce((sum, mark) => sum + mark, 0);

console.log(total);