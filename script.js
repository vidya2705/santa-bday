let current = 0;

const questions = [
  {
    q: "How we become friends?",
    options: ["school", "clg", "call", "semester"],
    correct: "call",
    img: "images/img1.jpg",
    msg: "That one call changed everything 🤗"
  },
  {
    q: "When we took our first selfie with same color dress?",
    options: ["restaurant", "namma chai", "sjt-foodies", "home"],
    correct: "restaurant",
    img: "images/img2.jpg",
    msg: "I can still picture that moment when we took the photo — My face showed a little discomfort, but  it was so real, so us. That imperfect smile is what makes it perfect, because it reflects our true bond. 💛"
  },
  {
    q: "Vidya is your?",
    options: ["puppy", "mapla", "friend", "close one"],
    correct: "mapla",
    img: "images/img3.jpg",
    msg: "No matter what, I’ll always be your mapla — the one who stands by you through every high and low. Having you in my life feels like a blessing, because you’re such a pure and beautiful soul, and I’m grateful every single day. 😌"
  },
  {
    q: "Which same T-shirt color we have?",
    options: ["maroon", "yellow", "black", "white"],
    correct: "maroon",
    img: "images/img4.jpg",
    msg: "You are not just a part of my life, you are the very best part of it. Every memory, every laugh, every moment with you feels like the highlight of my journey. 🫣😇 "
  },
  {
    q: "My first gift for your birthday?",
    options: ["bike", "guitar", "keychain", "bracelet"],
    correct: "bracelet",
    img: "images/img5.jpg",
    msg: "This may be a small gift, but it carries the weight of all my emotions. It’s a symbol of how deeply I value you, and how much happiness you bring into my world. 😊"
  },

  // ✅ YOUR NEW QUESTION ADDED (fixed syntax only)
  {
    q: "Do you remember this pic?",
    options: ["😃","😇","😌","😊"],
    correct: "😇",
    img: "images/img6.jpg",
    msg: "Behind that picture, there were so many challenges and fights that made both of us feel heavy. This day will always remain unforgettable, because it holds all those emotions we went through together. At this moment, I want to sincerely say sorry for all the times I made you feel bad. I know I’ve done things that hurt you, and I can’t change the past. I may not be the best part of your journey, but you’ve made me realize that you are truly the best part of mine. Wherever life takes us — no matter where you go or where I go — we will always remain the same for each other. Thank you for adjusting with me, thank you for staying, and most of all… THANK YOU🫂😊"
  }
];

function startExperience() {
  document.getElementById("start").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  let music = document.getElementById("bgMusic");
  music.play().catch(e => console.log(e));

  loadQuestion();
}

function loadQuestion() {
  let q = questions[current];
  quiz.classList.add("fade-in");

  quiz.innerHTML = `<h2>${q.q}</h2>`;

  q.options.forEach(opt => {
    quiz.innerHTML += `<button onclick="checkAnswer('${opt}')">${opt}</button>`;
  });

  quiz.innerHTML += `<div id="error"></div>`;

  if (current > 0) {
    quiz.innerHTML += `<button onclick="prevQuestion()">⬅️ Back</button>`;
  }
}

function checkAnswer(ans) {
  let q = questions[current];
  if (ans === q.correct) {
    showResult(q);
  } else {
    document.getElementById("error").innerText = "Try again 😜";
  }
}

function showResult(q) {
  document.getElementById("quiz").innerHTML = "";
  let result = document.getElementById("result");
  result.classList.remove("hidden");

  document.getElementById("memoryImg").src = q.img;
  typeWriter(q.msg);
}
function typeWriter(text) {
  let i = 0;
  let speed = 30;
  let msgBox = document.getElementById("message");
  msgBox.innerHTML = "";

  function typing() {
    if (i < text.length) {
      msgBox.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

function nextQuestion() {
  current++;
  document.getElementById("result").classList.add("hidden");

  if (current < questions.length) {
    loadQuestion();
  } else {
    showFinal();
  }
}

function prevQuestion() {
  current--;
  loadQuestion();
}

function showFinal() {
  document.getElementById("quiz").innerHTML = "";
  document.getElementById("result").classList.add("hidden");

  let final = document.getElementById("final");
  final.classList.remove("hidden");

  document.getElementById("finalMsg").innerText =
`From a random call to becoming my favorite person…  

We didn’t plan this,  
but somehow you became a part of my every day.  

Every laugh, every fight, every small moment,  
every memory with you means more than you know.  

Happy Birthday SANTA ❤️  

No matter what happens,  
you’ll always be someone special in my life.
                                       -Vidya.B `;

  // ✅ FIXED VIDEO ID
  setTimeout(() => {
    const video = document.getElementById("finalVideo");
    video.muted = true;
    video.play().then(() => {
      if (video.requestFullscreen) {
        video.requestFullscreen();
      }
    }).catch(err => {
      console.log("Autoplay blocked:", err);
    });
  }, 2000);
}
for (let i = 0; i < 50; i++) {
  let confetti = document.createElement("div");
  confetti.classList.add("confetti");

  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.backgroundColor =
    "hsl(" + Math.random() * 360 + ", 100%, 50%)";

  confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";

  document.body.appendChild(confetti);
}