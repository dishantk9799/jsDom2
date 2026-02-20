let btn = document.querySelector("button");
let container = document.querySelector("#progress");
let progress = 0;


let wrapper = document.createElement("div");
wrapper.classList.add("progress");

let bar = document.createElement("div");
bar.classList.add("progressBar");

wrapper.append(bar);

container.append(wrapper);

btn.addEventListener("click", function () {

    let increase = Math.floor(Math.random() * 21) + 10;

    progress += increase;

    if (progress > 100) {
        progress = 100;
    }

    bar.style.width = progress + "%";

});