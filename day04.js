// console.log("Hello Day 04 JS")

let num1 = 12;

let num2 = "3"; // string    // Not a Number

// console.log("sum = " , num1+num2)    // 123 , we can use , to define variable with string

// console.log('diff = ' , num1-num2)  // 12 - 3 = 9

// console.log('multi = ' , num1*num2)

// console.log('multi = ' , num1/num2)

// ==   // ===

let a1 = 5;

let b1 = "5";

let c1 = "5";

// console.log(a1 == b1)  // true

// console.log(a1 === b1)  // false

// console.log(b1 === c1)  // true

// == compare the values without respecting the data type

// === while compare the values with respecting the data type

// Funtions : methods ?

// to execute a piece of or an operation
// code reusability

// 10 * 10 = 100 lines

// 21 lines  -  79 lines saved

// sevral ways to create functions in JS

// 1. Normal Function : using function keyword

function greet() {
  console.log("good morning..!");
}
// greet()

function sum(a, b) {
  console.log("add = ", a + b);
}
// sum(5,3)

function multiply(a, b) {
  return a * b;
}

// console.log(multiply(5,4))

// why we use return :

// ------- store calculator -------

function calculateDiscounted(price, percent) {
  let newPrice = price - price * (percent / 100);

  return newPrice;
}

function totalBillWithGST(price, dis_per) {
  let discountedPrice = calculateDiscounted(price, dis_per);

  let applicable15GST = discountedPrice * 0.15;

  let finalPrice = discountedPrice + applicable15GST;

  console.log("original Price : ", price);
  console.log("discount applied : ", dis_per, "%");
  console.log("price after discount : ", discountedPrice);
  console.log("GST Applied of 15% : ", applicable15GST);
  console.log("Final Bill : ", finalPrice);
}

totalBillWithGST(100, 20);

function sum(a, b) {
  let c = a + b; // 1000 lines
  return c;
}
function average(a, b) {
  let c = sum(a, b);
  let avg = c / 2;
  return avg ; 
}
console.log("avg : " , average(5, 3))


function sum_OP(a,b){
       return a+b ;
}

function avg_OP(a,b){
       return sum_OP(a,b)/2 ;
}

console.log("avg_OP : " , avg_OP(5,3))
