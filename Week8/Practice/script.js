let heading = document.getElementById("title");
console.log(heading);
heading.style.color="red";
heading.style.backgroundColor="yellow";
// heading.classList.add("active");

let para = document.querySelector(".text");
console.log(para);

let paragraphs = document.querySelectorAll(".text");
console.log(paragraphs);

// Events
let btn = document.getElementById("btn");
btn.addEventListener("click",function(){
    alert("Button Clicked!");
});


// let form = document.getElementById("LoginForm");
// form.addEventListener("submit", function(event){
//     event.preventDefault();  // prevents page reload 
//     alert("Form Submitted!");
// });


let input = document.getElementById("nameInput");
input.addEventListener("keyup", function(){
    console.log(input.value);
});

document.getElementById("title").innerText="Hello World!";

document.getElementById("box").innerHTML="<b>Hi Everyone!</b>";

let newPara = document.createElement("p");
newPara.innerText = "This is a new paragraph";
document.body.appendChild(newPara);

// Form Validation

let form = document.getElementById("myForm");
let nameInput = document.getElementById("name");
let error = document.getElementById("error");

form.addEventListener("submit", function(event){
    event.preventDefault();
    if(nameInput.value===""){
      error.innerText="Name is required!";
      error.style.color="red";
    }else{
        error.innerText = "Form submitted successfully!";
        error.style.color = "green";
    }
});


// Local Storage
localStorage.setItem("username", "ATU");

// localStorage.removeItem("username");

// localStorage.clear();

let user = localStorage.getItem("username");


console.log(user);

