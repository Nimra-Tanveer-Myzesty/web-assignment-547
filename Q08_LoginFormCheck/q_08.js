// Q_08 - JS Events

//variables
const form = document.getElementById("login-form");
const rollNo = document.getElementById("roll-no");
const pass = document.getElementById("password");
const loginBtn = document.getElementById("login-btn");
const loginMsg = document.getElementById("login-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (rollNo.value.trim() === "" || pass.value.trim() === "") {
    loginMsg.style.color = "Red";
    loginMsg.innerText = "Please fill in both fields";
  } else {
    loginMsg.style.color = "Blue";
    loginMsg.innerText = "Login details look fine";
  }
});

rollNo.addEventListener("input", () => {
    loginMsg.innerText = "";
});
pass.addEventListener("input", () => {
    loginMsg.innerText = "";
});
