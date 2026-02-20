let btn = document.querySelector("button");
let numbersContainer = document.querySelector(".numbers");
let result = document.querySelector(".result");

btn.addEventListener("click", function () {
    numbersContainer.innerHTML = "";
    let num1 = Math.floor(Math.random() * 9) + 1;
    let num2 = Math.floor(Math.random() * 9) + 1;
    let num3 = Math.floor(Math.random() * 9) + 1;
    let arr = [num1, num2, num3];

    arr.forEach(function (num) {
        let box = document.createElement("div");
        box.classList.add("box");
        box.innerText = num;
        numbersContainer.append(box);
    });

    if (num1 === num2 && num2 === num3) {
        result.innerText = "🎉 Jackpot!";
        result.style.color = "lime";
    } else {
        result.innerText = "Try Again!";
        result.style.color = "orange";
    }

});