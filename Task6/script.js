let container = document.querySelector(".container");

for (let i = 1; i <= 5; i++) {

    let box = document.createElement("div");
    box.classList.add("box");
    box.setAttribute("id", i);
    box.innerText = "Box " + i;
    container.append(box);

    box.addEventListener("click", function (e) {
        let id = e.target.getAttribute("id");
        console.log(id);
        e.target.remove();
    });

}