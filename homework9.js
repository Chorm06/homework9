// 1.
const nums = [5, 10, 15, 20, 25];

// 1a – square numbers
const squared = nums.map((value) => value ** 2);
console.log("1a:", squared);

// 1b – even numbers
const onlyEvens = nums.filter((v) => v % 2 === 0);
console.log("1b:", onlyEvens);

// 1c – sum using reduce
const totalSum = nums.reduce((acc, cur) => acc + cur, 0);
console.log("1c:", totalSum);


// 2.
const students = [
  { id: 1, name: "Alice", grade: 85 },
  { id: 2, name: "Bob", grade: 75 },
  { id: 3, name: "Charlie", grade: 95 },
  { id: 4, name: "David", grade: 60 }
];

// 2a – extract names
const studentNames = students.map((st) => st.name);
console.log("2a:", studentNames);

// 2b – filter passed students
const passedList = students.filter((st) => st.grade >= 70);
console.log("2b:", passedList);

// 2c – average grade
const avg = students.reduce((acc, st) => acc + st.grade, 0) / students.length;
console.log("2c:", avg);


// 3. filter → map → reduce (one chain)
const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 },
  { id: 4, name: "Monitor", price: 150 }
];

const totalValue = products
  .filter(item => item.price >= 100)
  .map(item => ({ ...item, price: item.price * 2 }))  
  .reduce((acc, obj) => acc + obj.price, 0);

console.log("3:", totalValue);
