// Q_20 JS Events

// Variables
const pass = document.getElementById("password");
const toggle = document.getElementById("show-password");
const msg = document.getElementById("strength");
const passLen = document.getElementById("len");

let passwordLen = 0;

pass.addEventListener("input", () => {
    passwordLen++;

  if (pass.value.length < 6) {
    msg.style.color = "Red";
    msg.innerText = "Weak";
  } else if (pass.value.length >= 6 && pass.value.length <= 9) {
    msg.style.color = "Orange";
    msg.innerText = "Medium";
  } else {
    msg.style.color = "Green";
    msg.innerText = "Strong";
  }
  passLen.innerText = passwordLen;
});

toggle.addEventListener("click", () => {
  if (!(pass.value.trim() === "")) {
    if (toggle.innerText === "Show") {
      pass.type = "text";
      toggle.innerText = "Hide";
    } else {
      pass.type = "password";
      toggle.innerText = "Show";
    }
  }
});
