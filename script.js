// ============================
// PRELOADER
// ============================

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
    }, 1200);
});

// ============================
// TYPING EFFECT
// ============================

const typingText = document.getElementById("typing");

const words = [
    "Every Great Developer has one Great Mentor.",
    "Teachers inspire dreams.",
    "Learning never stops.",
    "Happy Guru Purnima Sir 🌸"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;
        }

    }

    setTimeout(typeEffect, deleting ? 40 : 80);

}

typeEffect();

// ============================
// SMOOTH SCROLL
// ============================

function scrollToSurprise() {

    document
        .getElementById("surprise")
        .scrollIntoView({

            behavior: "smooth"

        });

}

// ============================
// FLOATING HEARTS
// ============================

const heartContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.bottom = "-30px";

    heart.style.fontSize =
        18 + Math.random() * 18 + "px";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 6000);

}

setInterval(createHeart, 900);

// ============================
// MOUSE SPARKLES
// ============================

document.addEventListener("mousemove", (e) => {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = e.clientX + "px";

    sparkle.style.top = e.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 800);

});
// ============================
// SURPRISE MODAL
// ============================

const surpriseBtn = document.getElementById("surpriseBtn");

const terminal = document.getElementById("terminalText");

const errorMessage = document.getElementById("errorMessage");

const memeSection = document.getElementById("memeSection");

const surpriseModal = new bootstrap.Modal(
    document.getElementById("surpriseModal")
);

const compilerLines = [

    "Initializing Project...",
    "Loading HTML.....................✔",
    "Loading CSS......................✔",
    "Loading JavaScript...............✔",
    "Optimizing Responsive Layout.....✔",
    "Checking Mobile Compatibility....✔",
    "Connecting Bootstrap.............✔",
    "Building Tribute Website.........✔",
    "",
    "Compilation Successful ✔",
    "",
    "Running Program..."
];

surpriseBtn.addEventListener("click", () => {

    terminal.textContent = "";
    errorMessage.innerHTML = "";
    memeSection.classList.add("d-none");

    surpriseModal.show();

    let i = 0;

    const loading = setInterval(() => {

        if (i < compilerLines.length) {

            terminal.textContent += compilerLines[i] + "\n";

            terminal.scrollTop = terminal.scrollHeight;

            i++;

        } else {

            clearInterval(loading);

            setTimeout(showFunnyError, 1500);

        }

    }, 500);

});

// ============================
// FUNNY ERROR
// ============================

function showFunnyError() {

    errorMessage.innerHTML =
        "❌ ERROR 404 : Too Much Respect For Sir ❤️";

    setTimeout(() => {

        errorMessage.innerHTML =
            "😂 Just kidding...";

    }, 2000);

    setTimeout(() => {

        memeSection.classList.remove("d-none");

        launchConfetti();

    }, 3500);

}

// ============================
// SIMPLE CONFETTI
// ============================

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function launchConfetti() {

    particles = [];

    for (let i = 0; i < 180; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 3,
            d: Math.random() * 180,
            color: randomColor(),
            tilt: Math.random() * 10,
            speed: Math.random() * 3 + 2

        });

    }

    animateConfetti();

}

function randomColor() {

    const colors = [

        "#D4AF37",
        "#9D5C2D",
        "#FFD700",
        "#FF6B6B",
        "#4CAF50",
        "#42A5F5"

    ];

    return colors[
        Math.floor(Math.random() * colors.length)
    ];

}

function animateConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {

        ctx.beginPath();

        ctx.fillStyle = p.color;

        ctx.fillRect(p.x, p.y, p.r, p.r);

        p.y += p.speed;

        p.x += Math.sin(p.d);

        if (p.y > canvas.height) {

            p.y = -20;

        }

    });

    if (particles.length > 0) {

        requestAnimationFrame(animateConfetti);

    }

    setTimeout(() => {

        particles = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);

    }, 6000);

}

// ============================
// NAVBAR ACTIVE LINK
// ============================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item =>
            item.classList.remove("active")
        );

        link.classList.add("active");

    });

});

// ============================
// SCROLL ANIMATION
// ============================

const cards = document.querySelectorAll(".card-box");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s";

    observer.observe(card);

});

// ============================
// CONSOLE MESSAGE
// ============================

console.log("%c🌸 Happy Guru Purnima 🌸",
    "color:#D4AF37;font-size:24px;font-weight:bold;");

console.log("%cThank You Keyur Gohil Sir ❤️",
    "color:#9D5C2D;font-size:18px;font-weight:bold;");