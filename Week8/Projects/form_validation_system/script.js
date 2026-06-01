
document.getElementById("myForm").addEventListener("submit", function(e){

    // Stop form from submitting
    e.preventDefault();

    // Inputs
    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Error elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let confirmError = document.getElementById("confirmError");
    let successMessage = document.getElementById("successMessage");

    // Clear old messages
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    passwordError.innerHTML = "";
    confirmError.innerHTML = "";
    successMessage.innerHTML = "";

    let valid = true;

    // Validate empty name
    if(fullname === ""){
        nameError.innerHTML = "Full name is required";
        valid = false;
    }

    // Validate email
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(email === ""){
        emailError.innerHTML = "Email is required";
        valid = false;
    }
    else if(!email.match(emailPattern)){
        emailError.innerHTML = "Invalid email format";
        valid = false;
    }

    // Validate password
    if(password === ""){
        passwordError.innerHTML = "Password is required";
        valid = false;
    }
    else if(password.length < 6){
        passwordError.innerHTML = "Password must be at least 6 characters";
        valid = false;
    }

    // Confirm password
    if(confirmPassword === ""){
        confirmError.innerHTML = "Please confirm password";
        valid = false;
    }
    else if(password !== confirmPassword){
        confirmError.innerHTML = "Passwords do not match";
        valid = false;
    }

    // Success
    if(valid){
        successMessage.innerHTML = "Form Submitted Successfully!";
    }

});