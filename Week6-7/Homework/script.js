let students=["John","Fred","Aang", "Zuko", "Pascal"];
console.log("List of Students:");
console.log(students);

for(let i = 0; i < students.length; i++){
    console.log(students[i]);
}

let phone={
brand: "Samsung",
model: "Galaxy A15",
price: "Tsh 450000"
};
console.log(phone);
console.log("Brand:" , phone.brand);
console.log("Model:" , phone.model);
console.log("Price:" , phone.price);


function checkEvenOdd(number){
    if(number % 2 === 0){
        console.log(number + " is Even");
    }else{
        console.log(number + " is Odd");
    }
}

checkEvenOdd(10);
checkEvenOdd(7);


for(let i=1; i<=100; i++){
    console.log(i);
}

let username = "ATU";
let password = 12345;

let inputUsername = prompt("Enter username:");
let inputPassword = prompt("Enter password");

if (inputUsername == username && inputPassword == password){
   console.log("Login Successfully");
   alert("Welcome " + username);
}else if(inputUsername !== username){
    console.log("Login Failed!");
    console.log("Wrong Username");
}else if(inputPassword !== password){
    console.log("Login Failed!");
    console.log("Wrong password");
}