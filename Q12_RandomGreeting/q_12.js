// Q_12 JS Events

// Variables 
const greet = document.getElementById("greeting");
const greetBtn = document.getElementById("greet-btn");

const greetings = ["Hello", "Assalam u Alaikum", "Namaste", "Merhaba", "Hola", "Ciao"]

greetBtn.addEventListener("click", () => {
    const n = Math.floor(Math.random() * greetings.length);
    greet.innerText = greetings[n];
});
