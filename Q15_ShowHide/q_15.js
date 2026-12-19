// Q_15 JS Events

// Variables

const pText = document.getElementById("text");
const toggle = document.getElementById("toggle-btn");

const before = pText.innerText;

toggle.addEventListener("click", () => {
  if (toggle.innerText === "Hide") {
    pText.innerText = "Text Hidden";
    pText.style.color = "Gray";
    toggle.innerText = "Show";
  } else {
    pText.innerText = before;
    pText.style.color = "Black";
    toggle.innerText = "Hide";
  }
});
