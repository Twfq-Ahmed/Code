// //The docker provides the ability to package and run an application in a loosely isolated environment
// //Node is a runtime environment for executing JavaScript codes
// function Greet(name) {
//   console.log("Hello " + name);
// }

// Greet("Tawfique");

// // console.log(); // global object, so we can access it anywhere in any files. other global objects or functions include-
// // setTimeout(); // this is used to call a function after a delay
// // clearTimeout();

// // setInterval(); // repeatedly call a function after a given delay
// // clearInterval(); // stop calling the function being called repeatedly

// // //window.console.log() // can't be used by Node.js since it is a server-sided JavaScript runtime designed to operate without a browser

// // global.console.log(); //the object global is used for Node.js
// // global.setTimeout(); //of course the short form of just setTimeout is also valid

// // //however variables declared are not added to the global object so we can't do the following
// // var message = "";
// // console.log(global.message); //this shows undefined in console
// // gotta learn a lot of these JavaScript

// let x = 10;
// console.log(x);
// var y = 20;
// console.log(y);
// const p = 3.1416;
// console.log(p);

// function sum(a, b) {
//   return a + b;
// }
// console.log(sum(2, 3));
// console.log(sum(x, y));

// // Arrow function
// const summation = (a, b) => {
//   return a + b;
// };
// console.log(summation(11, 12));

// // Arrow function can also be written as
// const arrowSummation = (a, b) => a + b;
// console.log(arrowSummation(20, 40));

// const arrowGreet = (name) => "Welcome " + name;
// console.log(arrowGreet("Tawfique"));

// const withdraw = (bal, amount) => {
//   if (bal - amount >= 0) {
//     console.log("Success");
//   } else {
//     console.log("failed");
//   }
// };
// withdraw(200, 1500);

// //  Array
let numArray = [1, 2, 3, 4, 5];
// let v, w, z;
// console.log(numArray);
// numArray.push(6);
// console.log(numArray);
// v = numArray.pop();
// console.log(v);
// console.log(numArray);
// w = numArray.unshift(7); // insert new element at the start of an array and returns the new length of the array
// console.log(numArray);
// console.log(w);

//  Map

const newNumArray = numArray.map((element) => element + 5);
console.log(newNumArray);

//  Filter

const filterNumArray = numArray.filter((element) => element > 3);
console.log(filterNumArray);

// Reduced

const reducedValue = numArray.reduce((sum, element) => {
  return sum + element;
}, 0);
console.log(reducedValue);

console.log(numArray.some((element) => element > 4));
console.log(numArray.every((element) => element < 6));

//  Object
const student = {
  id: "22-46502-1",
  name: "Tawfique",
};
console.log(student.id, student.name);
//console.log(student("id")); //shows an error TypeError: student is not a function

student.dept = "CSE";
console.log(student.id, student.name, student.dept);

//  Object destructuring and array destructuring

let arr2 = [10, 20, 30, 40, 50];

// let v1 = arr2[0];
// let v2 = arr2[1];
// let v3 = arr2[2];
// let v4 = arr2[3];
// let v5 = arr2[4];
//This takes too much time and too many lines of codes and is not scalable, so we use-

const [v1, v2, v3, v4, v5] = arr2; //  However we still need manually type the variable names. we can use rest operation to deal with this

console.log(v1, v2, v3, v4, v5);

//  Usually we need three variables to swap values of two variables but with destructuring we don't need the extra temp variable

let a = 10,
  b = 20;
[a, b] = [b, a];
console.log("a = " + a, "b = " + b);

const person = {
  name: "Mr. Meow",
  age: 20,
  money: 10,
};

//const { name, age, money } = person; //instead we can write-
const { name: newName, age: newAge, money: newMoney } = person;
console.log("Name: " + newName, "Age: " + newAge, "Money: $" + newMoney);

//  Spread
const testArr = [20, 30, 40, 50, 60];
function test(a, b, c, d, e) {
  return a + b + c + d + e;
}
console.log(test(...testArr));

const university = {
  name: "AIUB",
  location: "Kuril",
};

const universityE = {
  ...university,
  creditFee: 8000,
};

console.log(
  "University info: \nName: " +
    university.name +
    "\nLocation: " +
    university.location +
    "\n" +
    "Extended university info: \nCredit Fee: " +
    universityE.name +
    "\nLocation: " +
    universityE.location +
    "\n" +
    universityE.creditFee,
);
