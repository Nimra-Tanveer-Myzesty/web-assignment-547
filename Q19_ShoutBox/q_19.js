// Q_19 JS Events

// Variables
const inputTxt = document.getElementById("text-input");
const outputTxt = document.getElementById("output");
const resetBtn = document.getElementById("reset");


inputTxt.addEventListener("input", ()=>{
    outputTxt.innerText = inputTxt.value.toUpperCase();
});

resetBtn.addEventListener("click", ()=>{
    inputTxt.value = "";
    outputTxt.innerText = "";
});

