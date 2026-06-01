// Normal Function
// function add(a,b){
//    return a+b;
// }
// add(2,3);

// console.log(add(2,3));

// Arrow Function
// const add = (a,b)=>{
//     return a+b;
// }
// add(3,3);

// console.log(add(3,3));

// Shorter Version
const add = (a,b) => a + b;
add(4,5);

console.log(add(4,5));

const greet = name => "Hello " + name;
console.log(greet("Atu"));

// Destructuring
const colors = ["Red", "Blue", "Green"];
const[first, second] = colors;
console.log(first);
console.log(second);

// Object Destructuring
const student = {
    name: "John",
    age: 22
};

const{name, age} = student;
console.log(name);
console.log(age);

// Template literals
// Old Method
let firstName = "Atu";
console.log("Hello " + firstName);

// Template literal
let secondName = "Carlos";
console.log(`Hello ${secondName}`);

// Multi line Strings
let text = `
Welcome
to
Javascript
`;
console.log(text);

// Exporting Functions
// export function add(a,b) {
//     return a + b;
// }

// Importing Functions
// import {add} from `./math.js`;
// console.log(add(5,3));

// Convert Object to JSON 
const students = {
    name: "john",
    age: 22
};
let jsonData = JSON.stringify(students);
console.log(jsonData); 

// Convert JSON to Object 
let data = `{"name":"John","age":22}`;
let obj = JSON.parse(data);
console.log(obj.name);

// Basic Fetch Syntax
fetch("https://jsonplaceholder.typicode.com/users") 
.then(response => response.json()) 
.then(data => { 
console.log(data); 
});

// Promise Example
let myPromise = new Promise((resolve, reject) => { 
let success = true; 
if(success){ 
resolve("Operation Successful"); 
} else { 
reject("Operation Failed"); 
} 
}); 
myPromise 
.then(result => console.log(result)) 
.catch(error => console.log(error));

// Async Function
async function hello (){
    return "Hello World!";
}
hello().then(data=>console.log(data));

// Await Example
async function getUsers(){ 
let response = await fetch("https://jsonplaceholder.typicode.com/users"); 
let data = await response.json(); 
console.log(data); 
} 
getUsers();