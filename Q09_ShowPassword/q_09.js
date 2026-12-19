// Q_09 - JS Events

//variables
const showPass = document.getElementById("show-pass");
const pass = document.getElementById("password");

showPass.addEventListener("change", ()=>{
    if (showPass.checked){
        pass.type = "text";
    } else {
        pass.type = "password";
    }
});