// Q_06 - JS Events

// variables
const hoverMsg = document.getElementById("hover-msg");
const hiddenCard = document.getElementById("card");

hiddenCard.addEventListener("mouseover", ()=> {
    hiddenCard.style.backgroundColor = "lightgreen";
    hoverMsg.innerText = "You are on the card.";
});

hiddenCard.addEventListener("mouseout", ()=> {
    hiddenCard.style.backgroundColor = "";
    hoverMsg.innerText = "";
});