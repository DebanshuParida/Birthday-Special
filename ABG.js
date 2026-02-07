const messages = [
  "Tike Bhi Laja Sharam nahi tate??🥺  Dui barsa helani tahele mo sanagre kana jhula jhuluchu?? <br> Immediately Yes click kare!!😤❤️"
];

function noClick() {
  const msg = document.getElementById("message");
  const random = Math.floor(Math.random() * messages.length);
  msg.innerHTML = messages[random];
}

/* YES button logic – same webpage */
function yesClick() {
  document.getElementById("questionCard").style.display = "none";
  document.getElementById("sliderCard").style.display = "block";
}

/* Slider messages */
const loveMessages = {
  10: "Eh! 10%? Etiki hi bhala pauchu nahin? Thik achhi, bujhi gali 😒",
  20: "20%? Bas etiki? Mora value etiki hi ki?",
  30: "30% bhi kahin dauchu 🙂",
  40: "chadide mo maa, exam re 40% anile bhi ete kharab lagenahi",
  50: "50%? Achha… adha adha bhala pauchha boli laguchi 💖",
  60: "Oh! 60%? Ebe mora raga dhire dhire kamuchi 😌",
  70: "70%? bhala je but aau tike miligale mana ku shanti miliba.",
  80: "Ebe 80% dekhiki laguchi ki dui barsa helani sangare acchu",
  90: "90% deichu mane ame bahaghara bisayare bhabipariba",
  100: "100%!! Sabash ebe tahele proper future family planning karipariba ❤️"
};

function showLoveMessage(value) {
  document.getElementById("lovePercent").textContent = value + "%";
  document.getElementById("loveMessage").textContent =
    loveMessages[value] || "";

// Show NEXT button only at 100%
  if (value == 100) {
    document.getElementById("nextBtn").style.display = "inline-block";
  } else {
    document.getElementById("nextBtn").style.display = "none";
  }
}

/* NEXT PAGE LOGIC */
function goNext() {
  startLetter();
}

const letterLines = [
  "Hey love,\n\n",
  "I don’t know if words will ever be enough to explain what you mean to me, but my heart keeps asking me to try.\n\n",

  "Love: A word with infinite domains. A word that truly defines me. But still something was missing, and that something was You. Till the day I saw you I thought love is a complete emotion for me but I was wrong. How can I think love is complete when it itself means the connection of 2 beings. That Beautiful day I got someone who can complete the true meaning of love for me. \n\n",

  "When I think of you, my heart feels calm and excited at the same time. Your smile has a way of healing parts of me I never spoke about. Your voice feels like home. Even in my hardest moments, the thought of you gives me strength, because loving you reminds me that beautiful things exist.\n\n",

  "I love you for who you are — for your kindness, your childishness, your laughter, your emotions, and even your silence. I love the way you care, the way you feel deeply, and the way your presence alone can make an ordinary moment unforgettable.\n\n",

  "If I could promise you one thing, it would be this: I will always choose you. In happy days and difficult ones, in laughter and in tears, I want to stand beside you, hold your hand, and love you with honesty and patience. My heart is safest when it’s with you.\n\n",

  "This Letter is so small to exprees my proper inner feeling. Book would be a better choice, Hope so in Future...Someday 🥰.\n\n",

  "Anyways I have to keep it restricted, But I want to say:- ",

  "You are my favorite thought, my sweetest feeling, and my greatest blessing. Loving you is one of the most beautiful things that has ever happened to me — and I’m grateful for you every single day. ❤️"
];

let lineIndex = 0;
let charIndex = 0;


function startLetter() {
  // Hide previous cards safely
  document.getElementById("sliderCard").style.display = "none";

  // Show letter card
  const letterCard = document.getElementById("letterCard");
  letterCard.style.display = "block";

  // RESET typing state (THIS IS THE KEY FIX)
  lineIndex = 0;
  charIndex = 0;

  const letterEl = document.getElementById("letterText");
  letterEl.textContent = "";

  // Play music (after user interaction → allowed)
  const music = document.getElementById("bgMusic");
  if (music) {
    music.volume = 0.3;
    music.play().catch(() => {});
  }

  // Start typing
  setTimeout(typeLetter, 500);
}

function typeLetter() {
  const letterEl = document.getElementById("letterText");

  if (lineIndex < letterLines.length) {
    if (charIndex < letterLines[lineIndex].length) {
      letterEl.textContent += letterLines[lineIndex][charIndex];
      charIndex++;
      setTimeout(typeLetter, 40);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeLetter, 400);
    }
  } else {
    // ✅ Letter completed → show Next button
    document.getElementById("finalNextBtn").style.display = "inline-block";
  }
}

function goFinalNext() {
  const music = document.getElementById("bgMusic");
  if (music) {
    music.pause();
    music.currentTime = 0;
  }

  document.getElementById("letterCard").style.display = "none";
  document.getElementById("quizCard").style.display = "block";
  loadQuestion();
}

/* MEMORY QUIZ DATA */
const quizData = [
  {
    question: "When do you think i fell in love with you? ",
    options: ["21st July 2023", "19th September 2023", "24th January 2024" , "2nd December 2023"],
    answer: 0
  },
  {
    question: "Who said I love you first? 😄",
    options: ["Me", "You", "Both at same time", "Said something in Odia instead!!"],
    answer: 3
  },
  {
    question: "Our favorite food together? 🍕",
    options: ["Pizza", "Ice cream", "Biryani", "Momos"],
    answer: 2
  },
  {
    question: "Who gets angry first? 😅",
    options: ["You", "Me", "Both", "Depend on the Situation"],
    answer: 1
  },
  {
    question: "What's my most annoying habit? ",
    options: ["Being Late", "Showacasing Love at a very Odd Time", "Irritating you at the most stupidest time", "Everytime asking what to Eat!!"],
    answer: 3
  },
  {
    question: "What makes our Love special? ",
    options: ["We grow together", "We accept each other as we are", "We choose each other", "We face the odds and even together"],
    answer: 3
  }
];

let currentQuestion = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById("quizQuestion").textContent = q.question;

  const buttons = document.querySelectorAll(".quiz-options button");
  buttons.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.disabled = false;
  });

  document.getElementById("quizResult").textContent = "";
  document.getElementById("nextQuizBtn").style.display = "none";
}

function checkAnswer(selected) {
  const q = quizData[currentQuestion];
  const result = document.getElementById("quizResult");
  const buttons = document.querySelectorAll(".quiz-options button");

  buttons.forEach(btn => btn.disabled = true);

  if (selected === q.answer) {
    result.textContent = "Correct! ❤️💖";
    result.style.color = "#d81b60";
  } else {
    result.textContent = "Wrong 😝 I know you better!";
    result.style.color = "#555";
  }

  document.getElementById("nextQuizBtn").style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("quizQuestion").textContent =
      "Quiz completed! 💕 You know us pretty well 😘";

    document.querySelector(".quiz-options").style.display = "none";
    document.getElementById("nextQuizBtn").style.display = "none";

    document.getElementById("quizResult").textContent =
      "Ready for the final surprise? 🎁❤️";

    // ✅ SHOW PROCEED BUTTON
    document.getElementById("proceedBtn").style.display = "inline-block";
  }
}

/* PHOTO ALBUM LOGIC */
const IMAGE_SIZE = 90;      // must match CSS
const IMAGE_GAP = 40;       // space between photos

const photoList = [
  "Photos/img1.jpg",
  "Photos/img2.jpg",
  "Photos/img3.jpg",
  "Photos/img4.jpg",
  "Photos/img5.jpg",
  "Photos/img6.jpg",
  "Photos/img7.jpg",
  "Photos/img8.jpg",
  "Photos/img9.jpg",
  "Photos/img10.jpg",
  "Photos/img11.jpg",
  "Photos/img12.jpg",
  "Photos/img13.jpg",
  "Photos/img14.jpg",
  "Photos/img15.jpg"
];

function proceedFurther() {
  // Hide quiz
  document.getElementById("quizCard").style.display = "none";

  // Show album
  document.getElementById("albumCard").style.display = "block";

  showPhotosOneByOne();
}

function showPhotosOneByOne() {
  const container = document.getElementById("albumContainer");
  container.innerHTML = "";

  const photoCount = photoList.length;

  // 🔹 Calculate required circumference
  const requiredCircumference = photoCount * (IMAGE_SIZE + IMAGE_GAP);

  // 🔹 Radius = C / 2π
  const radius = requiredCircumference / (2 * Math.PI);

  // Center based on container size
  const centerX = container.offsetWidth / 2;
  const centerY = container.offsetHeight / 2;

  const images = [];

  photoList.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;

    const angle = (index / photoCount) * 2 * Math.PI;
    img.dataset.angle = angle;

    const x = centerX + radius * Math.cos(angle) - IMAGE_SIZE / 2;
    const y = centerY + radius * Math.sin(angle) - IMAGE_SIZE / 2;

    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
    img.style.opacity = "0";

    container.appendChild(img);
    images.push(img);

    setTimeout(() => {
      img.style.opacity = "1";
    }, index * 450);
  });

  // Start orbit AFTER placement
  setTimeout(() => {
    startOrbit(images, centerX, centerY, radius);
  }, photoCount * 450 + 1000);
}

function startOrbit(images, centerX, centerY, radius) {
  setInterval(() => {
    images.forEach(img => {
      let angle = parseFloat(img.dataset.angle);
      angle += 0.0035; // slower, smoother, romantic

      const x = centerX + radius * Math.cos(angle) - IMAGE_SIZE / 2;
      const y = centerY + radius * Math.sin(angle) - IMAGE_SIZE / 2;

      img.style.left = `${x}px`;
      img.style.top = `${y}px`;

      img.dataset.angle = angle;
    });
  }, 30);
}

function finishJourney() {
  // Hide album
  document.getElementById("albumCard").style.display = "none";

  // Show final note
  const finalCard = document.getElementById("finalCard");
  finalCard.style.display = "block";
}


/* Floating Hearts */
const heartContainer = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 4 + 5 + "s";
  heartContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}, 400);
