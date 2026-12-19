// Q_13 JS Events

// Variables
const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");
const nextBtn = document.getElementById("next-btn");

let current = 0;

nextBtn.addEventListener("click", () => {
  // Reset all lights
  red.style.backgroundColor = "gray";
  yellow.style.backgroundColor = "gray";
  green.style.backgroundColor = "gray";

  if (current == 0) {
    red.style.backgroundColor = "Red";
  } else if (current == 1) {
    yellow.style.backgroundColor = "Yellow";
  } else if (current == 2) {
    green.style.backgroundColor = "Green";
  }
  current++;
  if (current == 3) {
    current = 0;
  }
});
