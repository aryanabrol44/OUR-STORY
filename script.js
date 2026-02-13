let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const nextButtons = document.querySelectorAll(".next-btn");
const body = document.body;

/* BACKGROUND THEMES */
const backgrounds = ["bg-1", "bg-2", "bg-3", "bg-4"];
body.classList.add("bg-1");

/* SLIDE NAVIGATION */
nextButtons.forEach(button => {
    button.addEventListener("click", () => {

        if (currentSlide < slides.length - 1) {
            slides[currentSlide].classList.remove("active");
            currentSlide++;
            slides[currentSlide].classList.add("active");

            changeBackground();
        }
    });
});

/* CHANGE BACKGROUND ON SLIDE */
function changeBackground() {
    body.classList.remove(...backgrounds);
    const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)];
    body.classList.add(randomBg);
}

/* RUNNING NO BUTTON */
const noBtn = document.getElementById("noBtn");

if (noBtn) {
    noBtn.addEventListener("mouseover", () => {
        const x = Math.random() * 300 - 150;
        const y = Math.random() * 200 - 100;
        noBtn.style.transform = `translate(${x}px, ${y}px)`;
    });
}

/* YES BUTTON FIREWORKS */
const yesBtn = document.getElementById("yesBtn");

if (yesBtn) {
    yesBtn.addEventListener("click", () => {

        for (let i = 0; i < 80; i++) {
            createFirework();
        }

        setTimeout(() => {
            document.querySelector(".container").innerHTML = `
                <h1>MY BABYY SAID YESSSSSS❤️</h1>
                
                <p>I LOVVEEE YOUUUU MYYY PRINCESSS 

                THANK YOU SAYING YESSSSSS</p>
            `;
        }, 1200);
    });
}

/* FIREWORK FUNCTION */
function createFirework() {
    const firework = document.createElement("div");

    firework.style.position = "fixed";
    firework.style.width = "8px";
    firework.style.height = "8px";
    firework.style.background = randomColor();
    firework.style.borderRadius = "50%";

    firework.style.left = window.innerWidth / 2 + "px";
    firework.style.top = window.innerHeight / 2 + "px";

    document.body.appendChild(firework);

    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 300;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    firework.animate([
        { transform: "translate(0, 0)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
    ], {
        duration: 1000,
        easing: "ease-out"
    });

    setTimeout(() => {
        firework.remove();
    }, 1000);
}

function randomColor() {
    const colors = ["#ff4d6d", "#ffffff", "#ffd700", "#ff99ac"];
    return colors[Math.floor(Math.random() * colors.length)];
}

/* FLOATING HEARTS */
setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 800);
