// Q_10 - JS Events

// variables
const body = document.getElementsByTagName("body")[0];
const heading = document.getElementsByTagName("h1")[0];
const para = document.getElementsByTagName("p")[0];
const themeBtn = document.getElementById("theme-btn");
const divBox = document.getElementsByClassName("container")[0];

themeBtn.addEventListener("click", () => {
  if (themeBtn.innerText == "Dark Mode") {
    themeBtn.innerText = "Light Mode";
    body.style.backgroundColor = "Black";
    divBox.style.backgroundColor = "Black";
    divBox.style.boxShadow = "5px 5px 20px white";
    heading.style.color = "White";
    para.style.color = "White";
  } else {
    themeBtn.innerText = "Dark Mode";
    body.style.backgroundColor = "White";
    divBox.style.backgroundColor = "White";
    divBox.style.boxShadow = "5px 5px 20px Gray";
    heading.style.color = "Black";
    para.style.color = "Black";
  }
});
