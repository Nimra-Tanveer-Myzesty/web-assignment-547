// Q_18 JS Events

// Variables
const box = document.getElementById("box");
const resetBtn = document.getElementById("reset");

let width = 100;
let height = 100;


box.addEventListener("dblclick", ()=> {
    width = 2 * width;
    box.style.width = width + "px";
    height = 2 * height;
    box.style.height = height + "px";
});

resetBtn.addEventListener("click", ()=> {
    width = 100;
    box.style.width = width + "px";
    height = 100;
    box.style.height = height + "px";
})