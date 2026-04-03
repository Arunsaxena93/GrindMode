let time = 1500;
let timer = null;

// Load stored data
let studyTime = localStorage.getItem("studyTime") || 0;
let streak = localStorage.getItem("streak") || 0;
let lastStudyDate = localStorage.getItem("lastStudyDate");
let dailyGoal = localStorage.getItem("dailyGoal") || 0;

// Motivation messages
const messages = [
  "Phone rakh aur padh 😤",
  "Tera competitor padh raha hai 📚",
  "Discipline > Motivation 🔥",
  "Aaj nahi padhega toh kal regret karega 😑",
  "Focus kar bhai 💪",
  "Tu kar sakta hai 🚀",
  "No excuses 😈"
];

// Timer display
function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;

  if (seconds < 10) seconds = "0" + seconds;

  document.getElementById("time").innerText =
    minutes + ":" + seconds;
}

// Stats update
function updateStats() {
  document.getElementById("studyTime").innerText =
    "Today's Study: " + studyTime + " min";

  document.getElementById("streak").innerText =
    "Streak: " + streak + " 🔥";
}

// Goal update
function updateGoal() {
  if (dailyGoal > 0) {
    let percent = Math.min((studyTime / dailyGoal) * 100, 100);

    document.getElementById("goal").innerText =
      "Goal: " + studyTime + " / " + dailyGoal + " min (" + Math.floor(percent) + "%)";
  } else {
    document.getElementById("goal").innerText =
      "Daily Goal: Not set";
  }
}

// Set goal
function setGoal() {
  let input = document.getElementById("goalInput").value;

  if (input > 0) {
    dailyGoal = input;
    localStorage.setItem("dailyGoal", dailyGoal);
    updateGoal();
  }
}

// Motivation
function setRandomMessage() {
  let randomIndex = Math.floor(Math.random() * messages.length);
  document.getElementById("message").innerText =
    messages[randomIndex];
}

// Start timer
function startTimer() {
  if (timer !== null) return;

  setRandomMessage();

  timer = setInterval(function () {
    time--;
    updateDisplay();

    if (time % 10 === 0) {
      setRandomMessage();
    }

    if (time <= 0) {
      clearInterval(timer);
      timer = null;

      document.getElementById("message").innerText =
        "Session Complete 🔥";

      // 🔊 Soft sound with volume control
      let sound = document.getElementById("completeSound");
      sound.volume = 0.3;
      sound.play();

      completeSession();
    }
  }, 1000);
}

// Complete session
function completeSession() {
  let today = new Date().toDateString();

  studyTime = parseInt(studyTime) + 25;

  if (lastStudyDate === today) {
  } else {
    let yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastStudyDate === yesterday.toDateString()) {
      streak++;
    } else {
      streak = 1;
    }

    lastStudyDate = today;
  }

  localStorage.setItem("studyTime", studyTime);
  localStorage.setItem("streak", streak);
  localStorage.setItem("lastStudyDate", lastStudyDate);

  updateStats();
  updateGoal();
}

// Reset
function resetTimer() {
  clearInterval(timer);
  timer = null;
  time = 1500;

  updateDisplay();

  document.getElementById("message").innerText =
    "Stay focused 😤";
}

// Anti-distraction
document.addEventListener("visibilitychange", function () {
  if (document.hidden && timer !== null) {
    clearInterval(timer);
    timer = null;

    document.getElementById("message").innerText =
      "You got distracted 😤 Session Failed";

    time = 1500;
    updateDisplay();
  }
});

// Initial load
updateDisplay();
updateStats();
updateGoal();