document.body.style.backgroundColor = "black";
document.body.style.color = "white";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";

let container = document.createElement("div");
container.style.textAlign = "center";


let button = document.createElement("button");
button.textContent = "Roll Dice";


let resultText = document.createElement("h2");


let dice1 = document.createElement("img");
let dice2 = document.createElement("img");

dice1.style.width = "100px";
dice2.style.width = "100px";
dice1.style.margin = "10px";
dice2.style.margin = "10px";

button.addEventListener("click", function () {

    let random1 = Math.floor(Math.random() * 6) + 1;
    let random2 = Math.floor(Math.random() * 6) + 1;

    dice1.src = `./img/${random1}.png`;
    dice2.src = `./img/${random2}.png`;

    if (random1 > random2) {
        resultText.textContent = "Player 1 Wins! 🎉";
    } else if (random2 > random1) {
        resultText.textContent = "Player 2 Wins! 🎉";
    } else {
        resultText.textContent = "It's a Draw! 🤝";
    }
});

container.append(dice1, dice2, button, resultText);
document.body.append(container);
