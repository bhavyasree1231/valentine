// --------- Randomize hearts so they are spread everywhere ----------
function randomizeHearts() {
  const hearts = document.querySelectorAll(".hearts span");

  hearts.forEach(h => {
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    h.style.animationDuration = 7 + Math.random() * 8 + "s";
    h.style.animationDelay = -Math.random() * 10 + "s";
    h.style.opacity = (0.6 + Math.random() * 0.4).toFixed(2);
  });
}

randomizeHearts();

// --------- Page logic ----------
const introPage = document.getElementById("introPage");
const questionPage = document.getElementById("questionPage");
const yesPage = document.getElementById("yesPage");

const startBtn = document.getElementById("startBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const againBtn = document.getElementById("againBtn");

const messages = [
  "NO",
  "Please 🥺",
  "Think again 💕",
  "Are you sure? 😢",
  "Pretty please 🥰",
  "Just say YES 😘"
];

let i = 0;
let x = 0;
let y = 0;

startBtn.onclick = () => {
  introPage.classList.add("hidden");
  questionPage.classList.remove("hidden");
};

yesBtn.onclick = () => {
  questionPage.classList.add("hidden");
  yesPage.classList.remove("hidden");
  launchConfetti();
};

againBtn.onclick = launchConfetti;

noBtn.onclick = () => {
  i = (i + 1) % messages.length;
  noBtn.textContent = messages[i];

  x += Math.random() * 60 - 30;
  y += Math.random() * 40 - 20;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
};

// --------- Confetti ----------
const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
window.onresize = resize;

let pieces = [];

function launchConfetti() {
  for (let i = 0; i < 130; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -10,
      r: Math.random() * 6 + 4,
      vy: Math.random() * 4 + 2,
      color: `hsl(${Math.random() * 360},90%,65%)`
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces.forEach(p => {
    p.y += p.vy;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  pieces = pieces.filter(p => p.y < canvas.height + 20);
  if (pieces.length) requestAnimationFrame(animate);
}
