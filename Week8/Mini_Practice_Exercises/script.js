let btn = document.getElementById("btn");

btn.addEventListener("click", function(){
     document.getElementById("heading").innerText = "Hello World!";
    document.body.style.backgroundColor = "blue";
    
});


let form = document.getElementById("myForm");
let nameInput = document.getElementById("name");
let passwordInput = document.getElementById("password");
let error = document.getElementById("error");

form.addEventListener("submit", function(event){
    event.preventDefault();
    if(nameInput.value===""||passwordInput.value===""){
        error.innerText="Name and password is required!";
        error.style.color="red";
    }else{
        error.innerText="Form submitted successfully!";
        error.style.color="green";
    }
});