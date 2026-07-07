const text =
"Happy Birthday My Love ❤️ I know we are far apart, but my heart is always with you. Today is your special day. Let's play a little love game!";

let i = 0;

function type(){

if(i < text.length){

document.getElementById("message").innerHTML += text.charAt(i);

i++;

setTimeout(type,50);

}

}

type();

function startGame(){

let score=0;

for(let j=0;j<30;j++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.top=Math.random()*100+"vh";

heart.onclick=function(){

score++;

heart.remove();

if(score==5){
<input("🎉 You Win!\n\nHappy Birthday My Beautiful Girl ❤️");

}

}

document.body.appendChild(heart);

}

}