// Q_04 - JS Events

// calling all ids as variables
const textBox = document.getElementById("text-box");
const charCount = document.getElementById("char-count");

// the same limit as maxlength in the html
const maxLength = 100;

// input event for the text box
// runs every time the user types, pastes or deletes text
textBox.addEventListener("input", () => {
  // characters left = limit - characters typed so far
  const left = maxLength - textBox.value.length;

  // show the number on the page
  charCount.innerText = left;
  if ( left <= 10) {
    charCount.style.color = "Red";
  } else {
    charCount.style.color = "Black";
  }
});
