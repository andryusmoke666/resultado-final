document.addEventListener("DOMContentLoaded", () => {
    createStars();

function createStars() {
    const sky = document.getElementById("stars");

    for (let i = 0; i < 120; i++) {
        const star = document.createElement("span");

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";

        sky.appendChild(star);
    }
}

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

const herName = "ELLY❤️(para Mi niña preciosa❤️)";
document.getElementById("name").innerText = herName;

const startDate = new Date("2025-01-01");
const today = new Date();
const diff = Math.floor((today - startDate) / (1000*60*60*24));

document.getElementById("counter").innerText =
`Han pasado ${2} años desde que te conocí ❤️`;

envelope.addEventListener("click", openLetter);

const text = `
Esto es un pequeño detalle que hago para ti ya que eres una persona muy importante para mi, no esteremos juntos este 14 pero aun asi quiero que sepas que te quiero mucho mi niña hermosa❤️se que no soy el hombre perfecto y tengo mas errores que virtudes pero aun asi con todo lo malo que tengo este chico de verdad te quiere; te extraña, te adora y quiere que estes bien, que no te pase nada💖, en todo este tiempo que estuve contigo, aunque discutimos nos separamos nos reconciliamos reimos jugamos tuvimos practicamente un hijo que fue el arion quisiera saber si aun puedo seguir en tu vida o no se quien sabe volver darle felicidad o alegria a tus ojos preciosos que tienes💖, a tus dias y abrazarte cuando lo necesites y talves no deberia decirlo pero sabes a me gusta decirlo y en este pequeño discurso: Te amo elly ❤️se que talvez no digas nd al respecto pero aunque sea quisiera saber si leiste todo lo que escribi para ti con un audio sabiendo que si lo leiste con eso seria feliz💖 y en este dia tu elly flor campos aguirre quisiera saber si; quieres ser mi san valentin❤️?
y antes que termines de tienes un juego para tocar 10 corazones💖 y ganar un premio y una ultima sorpresa que aparece cuando ganes el juego
`;

let i = 0;

function openLetter() {
    envelope.classList.add("open");

    music.play().catch(()=>{});

    confetti();

    setTimeout(() => {
        envelope.style.display = "none";
        letter.style.display = "block";
        typeWriter();
        createHearts();
    }, 800);
}

function typeWriter() {
    if (i < text.length) {
        document.getElementById("message").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

function createHearts() {
    const hearts = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        hearts.appendChild(heart);
        setTimeout(()=>heart.remove(),5000);
    }, 400);
}

/* CONFETI */

function confetti() {

    const colors = [
        "#ff4b5c",
        "#ffd700",
        "#ff66c4",
        "#00c2ff",
        "#ffffff"
    ];

    for (let i = 0; i < 8; i++) {

        setTimeout(() => {

            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight / 2;

            for (let j = 0; j < 25; j++) {

                const fw = document.createElement("div");
                fw.className = "firework";

                fw.style.left = x + "px";
                fw.style.top = y + "px";

                fw.style.background =
                    colors[Math.floor(Math.random() * colors.length)];

                document.body.appendChild(fw);

                setTimeout(() => fw.remove(), 1200);
            }

        }, i * 300);
    }
}


/* JUEGO */

let score = 0;
let gameInterval;

window.startGame = function () {
  document.getElementById("game").style.display = "block";
  score = 0;
  document.getElementById("score").innerText = score;

  gameInterval = setInterval(createHeart, 700);
};

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 90 + "%";
  heart.style.animationDuration = (2 + Math.random() * 2) + "s";

  heart.onclick = () => catchHeart(heart);

  document.getElementById("heartArea").appendChild(heart);

  setTimeout(() => heart.remove(), 4000);
}

function catchHeart(heart) {
  heart.remove();
  score++;
  document.getElementById("score").innerText = score;

  if (score >= 10) endGame();
}

function endGame() {
  clearInterval(gameInterval);
  alert("Ganaste 💘 Premio: un chocolate, unas papitas y una salida conmigo :3 😌");

  document.getElementById("finalBtn").style.display = "inline-block";
}


});

function showFinalScene() {
  document.getElementById("finalScene").style.display = "flex";
  startPetals(); 
}

function createPetal() {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.innerHTML = "🌸";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (3 + Math.random() * 3) + "s";

  document.getElementById("petals").appendChild(petal);

  setTimeout(() => petal.remove(), 6000);
}

function startPetals() {
  setInterval(createPetal, 300);
}
