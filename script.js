
// Birthday surprise button
function openSurprise() {
    alert("Surprise Thagana! ❤️🎂 You are the most special sister!");

    document.getElementById("birthdayMessage").style.display = "block";
}

// Floating hearts animation
function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.className = "heart";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = "4s";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 4000);
}

// Create hearts continuously
setInterval(createHeart, 500);
