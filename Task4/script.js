let arrImg=["./img/one.jpg","./img/two.jpg","./img/three.jpg","./img/four.jpg","./img/five.jpg","./img/six.jpg"];
let btn=document.querySelector('button');
let container=document.querySelector('div');

btn.addEventListener('click',function(){
    let randomImg=Math.floor(Math.random()*arrImg.length);
    let img = document.createElement("img");
    img.setAttribute("src", arrImg[randomImg]);
    container.append(img);
    console.log(img.getAttribute("src"));
});