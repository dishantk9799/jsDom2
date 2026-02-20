let btn = document.querySelector('button');
let inp = document.querySelector('input');
let result = document.querySelector('h3');

btn.addEventListener('click',function(){
    let value=Number(inp.value);
    if(value<1 || value>50){
        result.innerText="Enter valid number";
        result.style.color="red";
        return;
    }
    let randomNumber = Math.ceil(Math.random() * 50);
    if (value === randomNumber) {
        result.innerText = `🎉 You Won! Random Number was ${randomNumber}`;
        result.style.color="green";
    } else {
        result.innerText = `❌ Try Again! Random Number was ${randomNumber}`;
        result.style.color="orange";
    }
});