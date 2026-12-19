// Q_01 - JS Events



// calling all ids as variables
const btn = document.getElementById("hello-btn");
const username = document.getElementById("name");
const message = document.getElementById("hello-msg");


// click event
btn.addEventListener("click", function(e) {
    // prevent page load on submission
    e.preventDefault();

    //store text input in name variable
    let name = username.value;

    //show hidden message
    message.innerText = "Hello, " + name;
});