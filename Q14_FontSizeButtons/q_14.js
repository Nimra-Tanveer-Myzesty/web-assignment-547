// Q_14 JS Events

// Variables
const inc = document.getElementById("increase-btn");
const dec = document.getElementById("decrease-btn");
const txt = document.getElementById("text");
const msg = document.getElementById("msg");

let size = 16;

inc.addEventListener("click", () => {
  
    dec.style.backgroundColor = "#4caf50";
    
  if (size < 40) {
    size = size + 2;
    msg.innerText = "";
    txt.style.fontSize = size + "px";
  } 

  if (size === 40)  {
    msg.style.color = "Red";
    msg.innerText = "Maximum Limit Reached";
    inc.style.backgroundColor = "lightgray";
  }
});

dec.addEventListener("click", () => {
  
    inc.style.backgroundColor = "#4caf50";

  if (size > 12) {
    size = size - 2;
    msg.innerText = "";
    txt.style.fontSize = size + "px";

  } 
  if (size === 12) {
    msg.style.color = "Red";
    msg.innerText = "Minimum Limit Reached";
    dec.style.backgroundColor = "lightgray";
  }
});
