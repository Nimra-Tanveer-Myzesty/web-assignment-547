// Q_07 - JS Events

//variables 

const userInput = document.getElementById("key-input");
const pressedKey = document.getElementById("pressed-key");

userInput.addEventListener("keydown", (e)=> {
    if (e.key === "Enter") {
        pressedKey.style.fontWeight = "bold";
        pressedKey.innerText = "You Pressed Enter";
    } else {
        pressedKey.style.fontWeight = "normal";
        pressedKey.innerText = "You Pressed: " + e.key;
    }
});