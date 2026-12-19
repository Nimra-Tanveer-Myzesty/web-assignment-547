// Q_03 - JS Events

// variables

const userInput = document.getElementById("name");
const welcomeText = document.getElementById("welcome-msg");


// input and output at same time.

userInput.addEventListener("input", () => {
    welcomeText.innerText = userInput.value;
});