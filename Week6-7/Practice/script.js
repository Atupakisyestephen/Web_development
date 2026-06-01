console.log("Javascript connected successfully!");

// variables
let age=20;
age=19;
console.log(age);

const country="Tanzania";
console.log(country);

// Data Types
// String
let name="ATU";
console.log(name);

// Number
let marks=90;
console.log(marks);

let price=99.5;
console.log(price);

// Boolean
let isLoggedIn=true;
console.log(isLoggedIn);

// undefined
let x;
console.log(x);

// null
let y=null;
console.log(y);

// Operators
let a=10;
let b=3;

console.log(a+b);
console.log(a%b);

// Comparison operators
console.log(5==="5");
console.log(5=="5");

// Logical Operators
console.log(true&&false);

// Conditions
// If/else
  
    if(age>=18) {
    console.log("You are an adult");
    }
    else{
        console.log("You are a minor");
    }

    // else if
    
    if(marks>=80){
        console.log("A");
    }else if(marks>=60){
        console.log("B");
    }else{
        console.log("Fail");
    }

    // Switch Statement
    let day=2;
    switch(day) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        default:
            console.log("Invalid Day");
    }

    // loops(for,while)

    for(let i=1;i<=5;i++){
        console.log(i);
    }

    // While loops
    let i=1;
    while(i<=5){
        console.log(i);
        i++;
    }

    // Functions
    function greet() {
         console.log("Hello World!");
    }

    greet();

    function add(a,b){
        console.log(a+b);
    }

    add(5,10);

    function multiply(a,b){
        return a*b;
    }

    let result = multiply(3,4);
    console.log(result);

    // Arrays
    let fruits=["Mango", "Banana", "Orange"];
    fruits.push("Apple");
    fruits.pop();
    console.log(fruits[0]);
    console.log(fruits.length);

    for(let i=0;i<fruits.length;i++){
        console.log(fruits[i]);
    }

    // Objects
    let student = {
        name: "ATU",
        age: 20,
        course: "COMPUTER SCIENCE"
    };
    student.age=24;

    console.log(student.name);
    console.log(student.age);