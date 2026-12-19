// Q_10 - JS Events


// variables 
const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");
const likeCounter = document.getElementById("like-count");
const dislikeCounter = document.getElementById("dislike-count");

let likeCount = 0;
let dislikeCount = 0;


likeBtn.addEventListener("click", ()=> {
    likeCount = likeCount + 1;
    likeCounter.innerText = likeCount;
});

dislikeBtn.addEventListener("click", ()=> {
    dislikeCount = dislikeCount + 1;
    dislikeCounter.innerText = dislikeCount;
});
