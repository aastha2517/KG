// =============================
// Typing Effect
// =============================

const words = [
    "has one great mentor.",
    "starts with a great teacher.",
    "needs an inspiring guide.",
    "is shaped by an amazing Guru."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {
            deleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();


// =============================
// Gift Popup
// =============================

const popup = document.getElementById("popup");

document.getElementById("giftBtn").onclick = () => {

    popup.style.display = "flex";

    createConfetti();

}

function closeGift(){

    popup.style.display="none";

}


// =============================
// Floating Hearts
// =============================

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = Math.random()*100+"vw";

    heart.style.top = "100vh";

    heart.style.fontSize = (20+Math.random()*25)+"px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "999";

    heart.style.transition = "6s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform="translateY(-120vh)";
        heart.style.opacity="0";

    },100);

    setTimeout(()=>{

        heart.remove();

    },6500);

}

setInterval(createHeart,1500);


// =============================
// Mouse Sparkles
// =============================

document.addEventListener("mousemove",e=>{

    const dot=document.createElement("div");

    dot.style.position="fixed";

    dot.style.left=e.clientX+"px";

    dot.style.top=e.clientY+"px";

    dot.style.width="8px";

    dot.style.height="8px";

    dot.style.background="#D4AF37";

    dot.style.borderRadius="50%";

    dot.style.pointerEvents="none";

    dot.style.boxShadow="0 0 12px gold";

    document.body.appendChild(dot);

    setTimeout(()=>{

        dot.style.transition=".8s";

        dot.style.opacity="0";

        dot.style.transform="scale(4)";

    },10);

    setTimeout(()=>{

        dot.remove();

    },800);

});


// =============================
// Confetti
// =============================

function createConfetti(){

    for(let i=0;i<120;i++){

        let confetti=document.createElement("div");

        confetti.style.position="fixed";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.top="-20px";

        confetti.style.width="10px";

        confetti.style.height="10px";

        confetti.style.background=
        ["#FFD700","#9D5C2D","#ff4081","#00BCD4","#8BC34A"][Math.floor(Math.random()*5)];

        confetti.style.transform=
        `rotate(${Math.random()*360}deg)`;

        confetti.style.pointerEvents="none";

        confetti.style.zIndex="9999";

        document.body.appendChild(confetti);

        let duration=3000+Math.random()*3000;

        confetti.animate(

            [

                {transform:`translateY(0px) rotate(0deg)`},

                {transform:`translateY(${window.innerHeight+100}px) rotate(720deg)`}

            ],

            {

                duration:duration,

                easing:"linear"

            }

        );

        setTimeout(()=>{

            confetti.remove();

        },duration);

    }

}