// Q_02 - JS Events

// variables
const counter = document.getElementById("count");
const minus = document.getElementById("minus-btn");
const plus = document.getElementById("plus-btn");
const reset = document.getElementById("reset-btn");
const message = document.getElementById("msg");

let count = 0;

// click event for plus button
// add 1 to the count, show it on the page and clear any old message
plus.addEventListener("click", () => {
  count = count + 1;
  counter.innerText = count;
  message.innerText = "";
});

// click event for minus button
// subtract 1 only if count is above 0, otherwise show a red message
minus.addEventListener("click", () => {
  if (count > 0) {
    count -= 1;
    counter.innerText = count;
  } else {
    message.innerText = "Cannot Go Below 0";
    message.style.color = "red";
  }
});

// click event for reset button
// set the count back to 0 and clear any message
reset.addEventListener("click", () => {
  count = 0;
  counter.innerText = count;
  message.innerText = "";
});
