// ==========================
// Typing Effect
// ==========================

const words = [
    "has one great mentor.",
    "starts with a great teacher.",
    "needs an inspiring guide.",
    "becomes successful with the right Guru."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (!typing) return;

    let current = words[wordIndex];

    if (!deleting) {

        typing.innerHTML = current.substring(0, charIndex);

        charIndex++;

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typing.innerHTML = current.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();


// ==========================
// Message Popup
// ==========================

const popup = document.getElementById("popup");

const giftBtn = document.getElementById("giftBtn");

if (giftBtn) {

    giftBtn.onclick = function () {

        popup.style.display = "flex";

    }

}

function closeGift() {

    popup.style.display = "none";

}


// ==========================
// Surprise Button
// ==========================

const surpriseBtn = document.getElementById("surpriseBtn");

const modal = document.getElementById("secretModal");

const terminal = document.getElementById("terminal");

const meme = document.getElementById("meme");

const terminalText = document.getElementById("terminalText");

const lines = [

"Initializing Full Stack Project...",

"",

"Checking HTML............... ✅",

"Checking CSS................ ✅",

"Checking Bootstrap.......... ✅",

"Checking JavaScript......... ✅",

"Checking Sleep.............. ❌",

"Coffee Level................ ☕☕☕☕☕",

"Deadline.................... 2 Days 😭",

"Student Panic............... ██████████ 100%",

"",

"ERROR 404",

"Student Mental Peace Not Found 😭",

"",

"Opening Secret..."

];

let index = 0;

if (surpriseBtn) {

surpriseBtn.onclick = function () {

modal.style.display = "flex";

terminal.style.display = "block";

meme.style.display = "none";

terminalText.innerHTML = "";

index = 0;

typeTerminal();

}

}


// ==========================
// Terminal Animation
// ==========================

function typeTerminal(){

if(index < lines.length){

terminalText.innerHTML += lines[index] + "<br>";

index++;

setTimeout(typeTerminal,450);

}else{

setTimeout(function(){

terminal.style.display="none";

meme.style.display="block";

createConfetti();

},1200);

}

}


// ==========================
// Close Surprise
// ==========================

function closeSecret(){

modal.style.display="none";

terminal.style.display="block";

meme.style.display="none";

terminalText.innerHTML="";

}


// ==========================
// Confetti
// ==========================

function createConfetti(){

for(let i=0;i<120;i++){

let confetti=document.createElement("div");

confetti.style.position="fixed";

confetti.style.left=Math.random()*100+"vw";

confetti.style.top="-20px";

confetti.style.width="10px";

confetti.style.height="10px";

confetti.style.borderRadius="2px";

let colors=["#FFD700","#9D5C2D","#FF4081","#00BCD4","#8BC34A","#FF9800"];

confetti.style.background=colors[Math.floor(Math.random()*colors.length)];

confetti.style.pointerEvents="none";

confetti.style.zIndex="99999";

document.body.appendChild(confetti);

let duration=3000+Math.random()*2500;

confetti.animate([

{

transform:"translateY(0) rotate(0deg)",

opacity:1

},

{

transform:`translateY(${window.innerHeight+100}px) rotate(720deg)`,

opacity:0

}

],{

duration:duration,

easing:"linear"

});

setTimeout(()=>{

confetti.remove();

},duration);

}

}


// ==========================
// Floating Hearts
// ==========================

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="999";

heart.style.transition="6s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-120vh)";

heart.style.opacity="0";

},100);

setTimeout(()=>{

heart.remove();

},6200);

}

setInterval(createHeart,2500);


// ==========================
// Mouse Sparkle
// ==========================

document.addEventListener("mousemove",function(e){

const dot=document.createElement("div");

dot.style.position="fixed";

dot.style.left=e.clientX+"px";

dot.style.top=e.clientY+"px";

dot.style.width="8px";

dot.style.height="8px";

dot.style.background="#FFD700";

dot.style.borderRadius="50%";

dot.style.pointerEvents="none";

dot.style.boxShadow="0 0 12px gold";

dot.style.zIndex="9999";

document.body.appendChild(dot);

setTimeout(()=>{

dot.style.transition=".8s";

dot.style.transform="scale(4)";

dot.style.opacity="0";

},10);

setTimeout(()=>{

dot.remove();

},800);

});