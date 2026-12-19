// Q_05 - JS Events

// variables
const color  = document.getElementById("color-select");
const colorArea  = document.getElementById("color-box");
const shade = document.getElementById("shade-val");
const shadeBtn = document.getElementById("shade-btn");

color.addEventListener("change", () => {
    colorArea.style.backgroundColor = color.value;
});

shadeBtn.addEventListener("click", ()=>{
    colorArea.style.backgroundColor = shade.value;
});

