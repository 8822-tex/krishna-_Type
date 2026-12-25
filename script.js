// ===================================
// KRISHNA TYPE - COMPLETE JAVASCRIPT
// ===================================

const $ = id => document.getElementById(id);


// ===================================
// 1. LEARN TYPING LESSONS
// ===================================

const lessons = {
  home: {
    title: "Home Row Practice",
    description: "Place your fingers on the home row keys.",
    keys: "asdfjkl;",
    exercises: [
      "a s d f j k l ;",
      "asdf jkl;",
      "aa ss dd ff jj kk ll ;;",
      "asdf fdsa jkl; ;lkj",
      "sad dad fall ask"
    ]
  },

  top: {
    title: "Top Row Practice",
    description: "Learn the top row keys.",
    keys: "qwertyuiop",
    exercises: [
      "q w e r t y u i o p",
      "qwer uiop",
      "qq ww ee rr tt yy uu ii oo pp",
      "type your words",
      "power quiet write"
    ]
  },

  bottom: {
    title: "Bottom Row Practice",
    description: "Practice the bottom row keys.",
    keys: "zxcvbnm",
    exercises: [
      "z x c v b n m",
      "zxcv bnm",
      "zz xx cc vv bb nn mm",
      "zoom box van mix",
      "man can move"
    ]
  },

  alphabet: {
    title: "Alphabet Practice",
    description: "Practice all English alphabet letters.",
    keys: "abcdefghijklmnopqrstuvwxyz",
    exercises: [
      "a b c d e f g h i j",
      "k l m n o p q r s t",
      "u v w x y z",
      "abcdefghijklmnopqrstuvwxyz",
      "the quick brown fox jumps over the lazy dog"
    ]
  }
};

let currentLesson = "home";
let lessonIndex = 0;

function showKeyboard(keys) {
  const keyboard = $("keyboard");

  keyboard.innerHTML = [..."qwertyuiopasdfghjkl;zxcvbnm"]
    .map(key => {
      const active = keys.includes(key) ? "highlight" : "";
      return `<span class="key ${active}">${key}</span>`;
    })
    .join("");
}

function loadLesson() {
  const lesson = lessons[currentLesson];

  $("lessonTitle").textContent = lesson.title;
  $("lessonDescription").textContent = lesson.description;
  $("lessonText").textContent = lesson.exercises[lessonIndex];

  $("lessonInput").value = "";
  $("lessonFeedback").textContent = "Practice slowly and accurately.";
  $("lessonFeedback").style.color = "#94a3b8";

  showKeyboard(lesson.keys);
}

document.querySelectorAll("[data-lesson]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-lesson]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    currentLesson = button.dataset.lesson;
    lessonIndex = 0;

    loadLesson();
  });
});

$("lessonInput").addEventListener("input", () => {
  const expected = $("lessonText").textContent;
  const typed = $("lessonInput").value;

  if (typed === expected) {
    $("lessonFeedback").textContent =
      "Excellent! Lesson completed successfully.";

    $("lessonFeedback").style.color = "#4ade80";
  } else if (expected.startsWith(typed)) {
    $("lessonFeedback").textContent = "Correct! Keep going.";
    $("lessonFeedback").style.color = "#38bdf8";
  } else {
    $("lessonFeedback").textContent =
      "Some letters are incorrect. Check your typing.";

    $("lessonFeedback").style.color = "#fb7185";
  }
});

$("nextLesson").addEventListener("click", () => {
  const exercises = lessons[currentLesson].exercises;

  lessonIndex = (lessonIndex + 1) % exercises.length;

  loadLesson();
});

loadLesson();


// ===================================
// 2. TYPING PRACTICE
// ===================================

const practiceData = {
  letters: [
    "a s d f j k l",
    "q w e r t y u i o p",
    "z x c v b n m",
    "asdf jkl; qwer uiop",
    "abcdefghijklmnopqrstuvwxyz"
  ],

  words: [
    "apple banana orange",
    "keyboard computer screen",
    "practice improve learning",
    "school student education",
    "typing speed accuracy",
    "technology internet website"
  ],

  sentences: [
    "I am learning typing.",
    "Practice makes progress.",
    "Typing improves with time.",
    "Accuracy is more important than speed.",
    "I will practice every day.",
    "Learning new skills builds confidence."
  ]
};

let practiceCategory = "letters";

function newPractice() {
  const items = practiceData[practiceCategory];

  const random = Math.floor(Math.random() * items.length);

  $("practicePrompt").textContent = items[random];
  $("practiceInput").value = "";

  $("practiceFeedback").textContent =
    "Start typing the text shown above.";

  $("practiceFeedback").style.color = "#94a3b8";
}

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    practiceCategory = button.dataset.category;

    newPractice();
  });
});

$("newPractice").addEventListener("click", newPractice);

$("practiceInput").addEventListener("input", () => {
  const expected = $("practicePrompt").textContent;
  const typed = $("practiceInput").value;

  if (typed === expected) {
    $("practiceFeedback").textContent =
      "Perfect! Practice completed.";

    $("practiceFeedback").style.color = "#4ade80";
  } else if (expected.startsWith(typed)) {
    $("practiceFeedback").textContent = "Correct! Keep typing.";
    $("practiceFeedback").style.color = "#38bdf8";
  } else {
    $("practiceFeedback").textContent =
      "Check your typing and try again.";

    $("practiceFeedback").style.color = "#fb7185";
  }
});

newPractice();


// ===================================
// 3. TYPING SPEED TEST
// ===================================

const passages = [
  "Learning to type is an important computer skill. Practice every day to improve your speed and accuracy.",

  "Technology makes our lives easier. Computers help us learn, communicate, create and solve many problems.",

  "A good typist focuses on accuracy before speed. Regular practice builds confidence and improves performance.",

  "Every new skill takes time and effort. Keep practicing and never stop learning new things.",

  "Typing is useful for students, developers and professionals. Good typing skills save time and increase productivity."
];

let duration = 15;
let timeLeft = duration;
let timer = null;
let started = false;
let passage = "";

function getPassage() {
  return passages[Math.floor(Math.random() * passages.length)];
}

function renderText(typed = "") {
  $("typingText").innerHTML = [...passage].map((char, index) => {
    let className = "";

    if (index < typed.length) {
      className = typed[index] === char ? "correct" : "incorrect";
    } else if (index === typed.length) {
      className = "current";
    }

    return `<span class="${className}">${char === " " ? "&nbsp;" : char}</span>`;
  }).join("");
}

function updateStats() {
  const typed = $("typingInput").value;

  let correct = 0;
  let errors = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === passage[i]) {
      correct++;
    } else {
      errors++;
    }
  }

  const elapsed = Math.max(1, duration - timeLeft);

  const wpm = Math.round(
    (correct / 5) / (elapsed / 60)
  );

  const accuracy = typed.length
    ? Math.round((correct / typed.length) * 100)
    : 100;

  $("wpm").textContent = wpm;
  $("accuracy").textContent = accuracy + "%";
  $("errors").textContent = errors;

  renderText(typed);
}

function finishTest() {
  clearInterval(timer);

  timer = null;
  started = false;

  $("typingInput").disabled = true;

  $("result").hidden = false;

  $("resultMessage").textContent =
    `Your typing speed is ${$("wpm").textContent} WPM with ${$("accuracy").textContent} accuracy and ${$("errors").textContent} errors.`;

  $("startTest").textContent = "Start Again";
}

function resetTest() {
  clearInterval(timer);

  timer = null;
  started = false;

  timeLeft = duration;
  passage = getPassage();

  $("time").textContent = duration;
  $("wpm").textContent = "0";
  $("accuracy").textContent = "100%";
  $("errors").textContent = "0";

  $("typingInput").value = "";
  $("typingInput").disabled = true;

  $("result").hidden = true;
  $("startTest").textContent = "Start Test";

  renderText();
}

function startTest() {
  if (started) return;

  resetTest();

  started = true;

  $("typingInput").disabled = false;
  $("typingInput").focus();

  $("startTest").textContent = "Testing...";

  timer = setInterval(() => {
    timeLeft--;

    $("time").textContent = timeLeft;

    updateStats();

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

$("typingInput").addEventListener("input", () => {
  if (!started) return;

  updateStats();

  if ($("typingInput").value.length >= passage.length) {
    finishTest();
  }
});

document.querySelectorAll("[data-time]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-time]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    duration = Number(button.dataset.time);

    resetTest();
  });
});

$("startTest").addEventListener("click", startTest);

$("restartTest").addEventListener("click", resetTest);


// ===================================
// 4. INITIALIZE WEBSITE
// ===================================

resetTest();

console.log("KRISHNA TYPE website loaded successfully!");
