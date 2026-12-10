//console.log('hello from external JS')

// OOP Programming Language : 

// 1. variables
// 2. data types & objects
// 3. functions (methods)
// 4. Operators
// 5. control statements 
// 6. promises , async , await 

a = 10 ; // variables followss the scope rules { var, let, const}

a = 'unique'  // if no any scope provided by default its var

//console.log(a) 


// var : 

var captain = 'rohit' ;   // declaration and assign is possible

captain = 'virat'   // re-assignment is possible 

// --- 2000 --- 

var captain = 'dhoni'  // re-declaration and assign is also possible


// ---1000-----

//console.log(captain)   // var is mostly not allowed in industry 



// let

let batsman = 'vaibhav' ;  // declaration and assign is possible

batsman = 'shubman'   // re-assignment is possible 

// let batsman = 'sachin'  // re-declaration is not possible


// const 

const player = 'hardik'  // declaration and assign is possible

// player = 'bumrah' ;  // re-assignment is not possible 

// const num ;  // const variables should must be initialized at the timew of declaration
// num = 10 ; 


// Data Types :  

// Primitives  : String , number , boolean , bigint , undefined , null 
// Non-Primitives : Object , Array , Map {key:value} , set , date 



let city = 10 ; 

city = 'Pune'

let n = 123123 ; 

let d = 234234.234234 ; 

let z = 234234235235235235235235n ;  // adding n to large num in end is the process of denoting bigint

let m = null ; 

let o = false ; 

let p ; 

console.log(typeof city)
console.log(typeof n)
console.log(typeof d)
console.log(typeof z)
console.log(typeof m)
console.log(typeof o)
console.log(typeof p)


// non-primitives 

let fruits = ['mango' , 5 , true , 342342354235235235235n , null ]  // array

console.log(typeof fruits)

let student = {
    id: 101 , 
    name : 'raj' , 
    marks : 78
}

console.log(student)
console.log(student.name)

student.marks = 92 ; 

console.log(student)


let data = new Map()

data.set('id' , 222)
data.set('name' , 'tina')
data.set('salary' , 123456)

console.log(data)

let today = new Date()

console.log(today)

// imp not : date is followed by year , month , day\

// month starts from 0 to 11 means jan = 0 , feb = 1





