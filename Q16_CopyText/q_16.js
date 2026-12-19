// Q_16 JS Events

// Variables
const inputTxt = document.getElementById("text-input");
const copyBtn = document.getElementById("copy-btn");
const msg = document.getElementById("message");
const pasteBtn = document.getElementById("paste-btn");
const pastedContent = document.getElementById("output");

let copiedText = "";

copyBtn.addEventListener("click", () => {
  if (inputTxt.value === "") {
    msg.innerText = "Please Enter Something First!";
    msg.style.color = "Red";
    msg.classList.add("show");
  } else {
    copiedText = inputTxt.value;
    inputTxt.value = "";
    pastedContent.innerText = "";
    msg.innerText = "Copied Successfully!";
    msg.style.color = "Green";
    msg.classList.add("show");
  }
});

pasteBtn.addEventListener("click", () => {
  if (copiedText === "") {
    msg.innerText = "Nothing to Paste";
    msg.style.color = "Red";
    msg.classList.add("show");
  } else {
    pastedContent.innerText = copiedText;
    msg.innerText = "Pasted Successfully!";
    msg.style.color = "Green";
    msg.classList.add("show");
  }
});
