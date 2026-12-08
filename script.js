"use strict";
const btn = document.getElementById("run-btn")
const container = document.getElementById("game-container")
const scoreDisplay = document.getElementById("score")
let clicks = 0;
const WinAt = 3;

function moveButton() {
    const maxX = container.clientWidth - btn.offsetWidth;
    const maxY = container.clientHeight - btn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    btn.style.position = "absolute";
    btn.style.left = randomX + "px";
    btn.style.top = randomY + "px";
}

btn.addEventListener("mouseover", moveButton);

btn.addEventListener("click", function(){
    clicks = clicks + 1;
    scoreDisplay.textContent = "Kliknięcia: " + clicks;
    
    if (clicks >= WinAt) {
        btn.removeEventListener("mouseover", moveButton)
        btn.textContent = "Brawo!"
    }


});