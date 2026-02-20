let btn = document.querySelector('button');
let container=document.querySelector('.container');
let count=0;
function createCard() {
    let card = document.createElement("div");

    let r= Math.floor(Math.random()*256);
    let g= Math.floor(Math.random()*256);
    let b= Math.floor(Math.random()*256);
    card.style.backgroundColor = `rgb(${r},${g},${b})`;
    let width = Math.floor(Math.random() * 200) + 100;
    let height = Math.floor(Math.random() * 200) + 100;
    card.style.width = `${width}px`;
    card.style.height = `${height}px`;
    count++;
    card.setAttribute("id",count);
    container.append(card);
}
btn.addEventListener('click', function () {
    createCard()
});