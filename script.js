// ===== DATA =====
let datetxt = "6 May";
let datatxtletter =
  "My love. You are a very special girl. I always silently thank you for coming into my life. Today, I wish you all the best, lots of health, and lots of joy. I always hope we will celebrate many more birthdays like this together. Happy birthday to you.💕";
let titleLetter = "To you";

let charArrDate = datetxt.split("");
let charArrDateLetter = datatxtletter.split("");
let charArrTitle = titleLetter.split("");

let currentIndex = 0;
let currentIndexLetter = 0;
let currentIndexTitle = 0;

// ===== SELECTORS =====
let date__of__birth = document.querySelector(".date__of__birth span");

// ⚠️ FIXED selector (IMPORTANT)
let text__letter = document.querySelector(".card2-content h2");

// ===== DATE ANIMATION =====
setTimeout(function () {
  let timeDatetxt = setInterval(function () {
    if (currentIndex < charArrDate.length) {
      date__of__birth.textContent += charArrDate[currentIndex];
      currentIndex++;
    } else {
      let i = document.createElement("i");
      i.className = "fa-solid fa-star";
      document.querySelector(".date__of__birth").prepend(i);
      document
        .querySelector(".date__of__birth")
        .appendChild(i.cloneNode(true));
      clearInterval(timeDatetxt);
    }
  }, 100);
}, 12000); // reduced from 12000 (was crazy slow)

// ===== LETTER OPEN =====
let intervalContent;
let intervalTitle;

// ⚠️ FIX: use CLASS instead of duplicate ID
$(".btn__letter").on("click", function () {
  $(".box__letter").slideDown();
  $(".letter__border").slideDown();

  // Reset before typing again
  clearInterval(intervalContent);
  clearInterval(intervalTitle);
  text__letter.textContent = "";
  document.querySelector(".title__letter").textContent = "";
  currentIndexLetter = 0;
  currentIndexTitle = 0;

  // Title typing (fast)
  intervalTitle = setInterval(() => {
    if (currentIndexTitle < charArrTitle.length) {
      document.querySelector(".title__letter").textContent +=
        charArrTitle[currentIndexTitle];
      currentIndexTitle++;
    } else {
      clearInterval(intervalTitle);
    }
  }, 20);

  // Content typing (START IMMEDIATELY 🚀)
  intervalContent = setInterval(() => {
    if (currentIndexLetter < charArrDateLetter.length) {
      text__letter.textContent += charArrDateLetter[currentIndexLetter];
      currentIndexLetter++;
    } else {
      clearInterval(intervalContent);
    }
  }, 20);

  // Small animation delay only
  setTimeout(() => {
    document.querySelector("#heart__letter")?.classList.add("animationOp");
    document.querySelector(".love__img")?.classList.add("animationOp");
    document.querySelector("#mewmew")?.classList.add("animationOp");
  }, 100);
});

// ===== CLOSE LETTER =====
$(".fa-xmark").on("click", function () {
  clearInterval(intervalContent);
  clearInterval(intervalTitle);

  text__letter.textContent = "";
  document.querySelector(".title__letter").textContent = "";

  currentIndexLetter = 0;
  currentIndexTitle = 0;

  $(".box__letter").slideUp();
  $(".letter__border").slideUp();
});

// ===== MAIL OPEN =====
let mailBox = document.querySelector(".mail");
let boxmail = document.querySelector(".boxMail");

mailBox.onclick = function () {
  mailBox.classList.toggle("active");
  boxmail.classList.add("active");
};

// ===== FIREWORKS =====
let canvas = document.getElementById("fireworksCanvas");
if (canvas) {
  let ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  let particles = [];

  function createFirework(x, y) {
    for (let i = 0; i < 80; i++) {
      particles.push({
        x,
        y,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 5 + 2,
        life: 100,
      });
    }
  }

  function animateFireworks() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.life--;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${Math.random() * 360},100%,50%)`;
      ctx.fill();

      if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animateFireworks);
  }

  animateFireworks();

  document.getElementById("startFireworks")?.onclick = () => {
    setInterval(() => {
      createFirework(
        Math.random() * canvas.width,
        (Math.random() * canvas.height) / 2
      );
    }, 500);
  };
}