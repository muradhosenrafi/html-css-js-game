// ============== player-1 start ============
let plyone = document.querySelector(".plyone");
let texone = document.querySelector(".texone");
let btn1 = document.querySelector(".btn1");
let line = document.querySelector(".line");

// ============== player-2 start ============
let plytow = document.querySelector(".plytow");
let textow = document.querySelector(".textow");
let btn2 = document.querySelector(".btn2");
let line2 = document.querySelector(".line2");
let chance = document.querySelector(".chance");

let count = 5;

// ===== player-1 condition start =========
btn1.addEventListener("click", () => {
    if (!texone.value) {
        line.innerHTML = "Please enter something";
    } else if (isNaN(texone.value)) {
        line.innerHTML = "Please enter a number";
    } else if (texone.value >=10 || texone.value < 1) {
        line.innerHTML = "Enter a number 1 to 10";
    } else {
        plyone.style.display = "none";
        texone.style.display = "none";
        btn1.style.display = "none";
        line.style.display = "none";

        // show player 2
        plytow.style.display = "block";
        textow.style.display = "block";
        btn2.style.display = "block";
        chance.innerHTML = "Chance: " + count;
    }
});

// ============== player-2 condition start ============
btn2.addEventListener("click", () => {
    if (!textow.value) {
        line2.innerHTML = "Please enter something";
    } else if (isNaN(textow.value)) {
        line2.innerHTML = "Please enter a number";
    } else if (textow.value > 10 || textow.value < 1) {
        line2.innerHTML = "Enter a number 1 to 10";
    } else {
        if (count > 1) {
            count--;
            chance.innerHTML = "Chance: " + count;

            if (texone.value == textow.value) {
                line2.innerHTML = "🎉 Player Two Winner!";
                line2.style.color = "#22c55e";
                btn2.style.display = "none";
                textow.style.display = "none";
                chance.innerHTML = "";
            } else {
                line2.innerHTML = "❌ Wrong guess! Try again.";
                line2.style.color = "#facc15";
            }

        } else {
            count = 0;
            chance.innerHTML = "Chance: " + count;
            plytow.innerHTML = "😢 Player Two Loser";
            line2.innerHTML = "Game Over!";
            line2.style.color = "#ef4444";
            btn2.style.display = "none";
            textow.style.display = "none";
        }
    }
});