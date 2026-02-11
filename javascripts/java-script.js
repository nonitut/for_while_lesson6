document.addEventListener("DOMContentLoaded", function() {

for (let p = 0; p < 4; p++){
    console.log(`Я скушал ${p} грушу`);
}

let count = 1;
let hungry = true;

while(hungry){
    console.log(`Я скушал черешни ${count}`);
    count++;

    if(count > 2){
        hungry = false;
    }
}

let c = 1;
let s1 = document.querySelector(".s1");

document.body.addEventListener("click", function(event){
    if(event.target.classList.contains("box")){
        c++
        let newbox = document.createElement("div");
        newbox.classList.add("box");
        newbox.textContent = c;
        s1.appendChild(newbox);
    }
});


// ////////////////////////////////


let s2 = document.querySelector(".s2");
let generate = document.querySelector(".generate");

generate.addEventListener("click", function(){
    s2.innerHTML = "";
    for( let i = 1; i < 10; i++){
        let newb = document.createElement("div");
        newb.classList.add("box1");
        newb.textContent = i;
        newb.style.backgroundColor = getRandomColor();
        s2.appendChild(newb);
    }
});

function getRandomColor(){
    return "#" + Math.floor(Math.random()*16777215).toString(16);
}

    
});
