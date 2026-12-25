"use strict";

/* =====================================
   KRISHNA TYPE - SHARED DATA
===================================== */

const $ = selector => document.querySelector(selector);

const alphabetWords = [
  ["A", "APPLE", "apple"],
  ["B", "BALL", "ball"],
  ["C", "CAT", "cat"],
  ["D", "DOG", "dog"],
  ["E", "ELEPHANT", "elephant"],
  ["F", "FISH", "fish"],
  ["G", "GOAT", "goat"],
  ["H", "HOUSE", "house"],
  ["I", "ICE", "ice"],
  ["J", "JUG", "jug"],
  ["K", "KITE", "kite"],
  ["L", "LION", "lion"],
  ["M", "MANGO", "mango"],
  ["N", "NEST", "nest"],
  ["O", "ORANGE", "orange"],
  ["P", "PARROT", "parrot"],
  ["Q", "QUEEN", "queen"],
  ["R", "ROSE", "rose"],
  ["S", "SUN", "sun"],
  ["T", "TIGER", "tiger"],
  ["U", "UMBRELLA", "umbrella"],
  ["V", "VAN", "van"],
  ["W", "WATCH", "watch"],
  ["X", "XYLOPHONE", "xylophone"],
  ["Y", "YAK", "yak"],
  ["Z", "ZEBRA", "zebra"]
];

const lessons = {
  alphabet: {
    title: "A-Z ALPHABET",
    description: "Learn every letter with its word.",
    exercises: alphabetWords.map(item => item[2])
  },

  home: {
    title: "HOME ROW",
    description: "Practice home row keys.",
    exercises: ["asdf", "jkl;", "asdf jkl;", "ff jj", "dd kk", "ss ll"]
  },

  top: {
    title: "TOP ROW",
    description: "Practice top row keys.",
    exercises: ["qwer", "uiop", "qwerty", "poiuy"]
  },

  bottom: {
    title: "BOTTOM ROW",
    description: "Practice bottom row keys.",
    exercises: ["zxcv", "bnm", "zxcv bnm"]
  },

  words: {
    title: "WORD PRACTICE",
    description: "Practice common words.",
    exercises: ["cat", "dog", "book", "water", "school", "computer"]
  },

  sentences: {
    title: "SENTENCE PRACTICE",
    description: "Practice sentences.",
    exercises: [
      "I love learning.",
      "Practice makes progress.",
      "Typing is a useful skill."
    ]
  },

  numbers: {
    title: "NUMBER PRACTICE",
    description: "Practice numbers.",
    exercises: ["12345", "67890", "2026"]
  },

  symbols: {
    title: "SYMBOL PRACTICE",
    description: "Practice symbols.",
    exercises: ["!@#$", "%^&*", "()_+"]
  }
};


/* =====================================
   LEARNING ENGINE
===================================== */

function initLearning() {
  const input = $("#lessonInput");

  if (!input) return;

  const title = $("#lessonTitle");
  const description = $("#lessonDescription");
  const targetLetter = $("#targetLetter");
  const targetWord = $("#targetWord");
  const wordMeaning = $("#wordMeaning");
  const progressText = $("#progressText");
  const progressBar = $("#progressBar");
  const preview = $("#typedPreview");
  const feedback = $("#feedback");

  const correctCount = $("#correctCount");
  const errorCount = $("#errorCount");
  const accuracy = $("#accuracy");

  const nextButton = $("#nextExercise");
  const restartButton = $("#restartLesson");

  const params = new URLSearchParams(window.location.search);
  const requestedType = params.get("type") || "alphabet";
  const lesson = lessons[requestedType] || lessons.alphabet;

  const isAlphabet = requestedType === "alphabet" ||
    !lessons[requestedType];

  const exercises = lesson.exercises;

  let index = 0;
  let completed = 0;
  let advanceTimer = null;
  let locked = false;

  if (title) title.textContent = lesson.title;
  if (description) description.textContent = lesson.description;

  function getTarget() {
    return exercises[index] || "";
  }

  function updateProgress() {
    const total = exercises.length;

    if (progressText) {
      progressText.textContent = completed + " / " + total;
    }

    if (progressBar) {
      progressBar.style.width =
        (completed / total * 100) + "%";
    }
  }

  function updateStats(typed) {
    const target = getTarget();

    let correct = 0;
    let errors = 0;

    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === target[i]) {
        correct++;
      } else {
        errors++;
      }
    }

    if (correctCount) correctCount.textContent = correct;
    if (errorCount) errorCount.textContent = errors;

    const total = correct + errors;

    if (accuracy) {
      accuracy.textContent = total
        ? Math.round(correct / total * 100) + "%"
        : "100%";
    }

    return { correct, errors };
  }

  function renderPreview(typed) {
    if (!preview) return;

    const target = getTarget();
    preview.innerHTML = "";

    if (!typed.length) {
      const placeholder = document.createElement("span");
      placeholder.className = "placeholder-text";
      placeholder.textContent = "Your typing will appear here...";
      preview.appendChild(placeholder);
      return;
    }

    for (let i = 0; i < target.length; i++) {
      const span = document.createElement("span");

      if (i < typed.length) {
        span.textContent = typed[i];
        span.className = typed[i] === target[i]
          ? "correct"
          : "wrong";
      } else {
        span.textContent = target[i];
        span.className = "pending";
      }

      preview.appendChild(span);
    }
  }

  function showExercise() {
    clearTimeout(advanceTimer);
    locked = false;

    const target = getTarget();

    if (!target) return;

    if (isAlphabet) {
      const item = alphabetWords[index];

      if (targetLetter) targetLetter.textContent = item[0];
      if (targetWord) targetWord.textContent = item[1];
      if (wordMeaning) {
        wordMeaning.textContent = "Type the word: " + item[2];
      }
    } else {
      if (targetLetter) {
        targetLetter.textContent = "LESSON " + (index + 1);
      }

      if (targetWord) {
        targetWord.textContent = target.toUpperCase();
      }

      if (wordMeaning) {
        wordMeaning.textContent = "Type the text shown above.";
      }
    }

    input.disabled = false;
    input.value = "";

    renderPreview("");
    updateStats("");
    updateProgress();

    if (feedback) {
      feedback.textContent = "Ready? Start typing!";
      feedback.className = "feedback";
    }

    if (nextButton) {
      nextButton.disabled = true;
    }

    input.focus();
  }

  function finishLesson() {
    clearTimeout(advanceTimer);
    locked = true;

    input.disabled = true;

    if (targetLetter) targetLetter.textContent = "✓";
    if (targetWord) {
      targetWord.textContent = isAlphabet
        ? "A-Z COMPLETED!"
        : "LESSON COMPLETED!";
    }

    if (wordMeaning) {
      wordMeaning.textContent = "You completed this lesson successfully.";
    }

    if (feedback) {
      feedback.textContent = "Congratulations! Training completed.";
      feedback.className = "feedback good";
    }

    if (nextButton) {
      nextButton.disabled = true;
      nextButton.textContent = "COMPLETED ✓";
    }

    if (progressText) {
      progressText.textContent =
        exercises.length + " / " + exercises.length;
    }

    if (progressBar) progressBar.style.width = "100%";
  }

  function moveNext() {
    if (locked) return;

    locked = true;
    completed++;
    updateProgress();

    if (feedback) {
      feedback.textContent = "✓ Excellent! Moving to the next exercise...";
      feedback.className = "feedback good";
    }

    if (nextButton) {
      nextButton.disabled = true;
    }

    advanceTimer = setTimeout(() => {
      if (index < exercises.length - 1) {
        index++;
        showExercise();
      } else {
        finishLesson();
      }
    }, 650);
  }

  input.addEventListener("input", () => {
    if (locked || input.disabled) return;

    const target = getTarget();

    let typed = input.value.toLowerCase();

    if (typed.length > target.length) {
      typed = typed.slice(0, target.length);
      input.value = typed;
    }

    renderPreview(typed);

    const stats = updateStats(typed);

    if (typed.length === 0) {
      if (feedback) {
        feedback.textContent = "Ready? Start typing!";
        feedback.className = "feedback";
      }
      return;
    }

    const lastIndex = typed.length - 1;
    const lastCorrect = typed[lastIndex] === target[lastIndex];

    if (feedback) {
      if (lastCorrect) {
        feedback.textContent = "✓ Correct! Keep going...";
        feedback.className = "feedback good";
      } else {
        feedback.textContent = "✗ Incorrect letter. Correct it and continue.";
        feedback.className = "feedback bad";
      }
    }

    if (typed === target) {
      moveNext();
    }
  });

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      // Manual skipping is intentionally disabled.
      // The next exercise starts automatically after a correct answer.
    });
  }

  if (restartButton) {
    restartButton.addEventListener("click", () => {
      clearTimeout(advanceTimer);

      index = 0;
      completed = 0;
      locked = false;

      if (nextButton) {
        nextButton.textContent = "NEXT LETTER →";
      }

      showExercise();
    });
  }

  showExercise();
}


/* =====================================
   SPEED TEST ENGINE
===================================== */

function initSpeedTest() {
  const typingInput = $("#typingInput");
  const passageElement = $("#passage");

  if (!typingInput || !passageElement) return;

  const timerElement = $("#timer");
  const wpmElement = $("#wpm");
  const accuracyElement = $("#accuracyTest");
  const errorsElement = $("#errorsTest");
  const resultMessage = $("#resultMessage");

  const startButton = $("#startTest");
  const restartButton = $("#restartTest");
  const tryAgainButton = $("#tryAgain");

  const timerButtons = document.querySelectorAll("[data-time]");

  const passages = [
    "Typing is a valuable skill that helps us communicate faster and work more efficiently. Practice every day to improve your accuracy and speed.",
    "Learning something new requires patience and regular practice. Keep your fingers on the keyboard and focus on accuracy before speed.",
    "Technology makes our lives easier. A good typing skill helps students, developers and professionals complete their work efficiently.",
    "Success comes from consistent effort. Practice a little every day and gradually improve your typing speed and confidence."
  ];

  let duration = 15;
  let remaining = 15;
  let timer = null;
  let running = false;
  let startTime = 0;
  let passage = "";
  let testCorrect = 0;
  let testErrors = 0;

  function renderPassage() {
    passageElement.innerHTML = "";

    const fragment = document.createDocumentFragment();

    for (const char of passage) {
      const span = document.createElement("span");
      span.textContent = char;
      fragment.appendChild(span);
    }

    passageElement.appendChild(fragment);
  }

  function colorPassage(typed) {
    const spans = passageElement.children;

    for (let i = 0; i < spans.length; i++) {
      const element = spans[i];

      element.classList.remove("correct", "wrong", "current");

      if (i < typed.length) {
        element.classList.add(
          typed[i] === passage[i] ? "correct" : "wrong"
        );
      } else if (i === typed.length) {
        element.classList.add("current");
      }
    }
  }

  function updateStats() {
    const elapsed = running
      ? Math.max(0.1, (Date.now() - startTime) / 1000)
      : Math.max(0, (duration - remaining));

    const wpm = elapsed > 0
      ? Math.round((testCorrect / 5) / (elapsed / 60))
      : 0;

    const total = testCorrect + testErrors;

    const accuracy = total
      ? Math.round(testCorrect / total * 100)
      : 100;

    if (wpmElement) wpmElement.textContent = wpm;
    if (accuracyElement) {
      accuracyElement.textContent = accuracy + "%";
    }
    if (errorsElement) errorsElement.textContent = testErrors;
    if (timerElement) timerElement.textContent = remaining;
  }

  function resetTest() {
    clearInterval(timer);
    timer = null;
    running = false;

    testCorrect = 0;
    testErrors = 0;
    remaining = duration;

    typingInput.value = "";
    typingInput.disabled = true;

    if (resultMessage) resultMessage.textContent = "";

    updateStats();
  }

  function endTest() {
    if (!running) return;

    clearInterval(timer);
    timer = null;
    running = false;

    typingInput.disabled = true;

    updateStats();

    if (resultMessage) {
      resultMessage.textContent =
        "Test completed! WPM: " +
        (wpmElement ? wpmElement.textContent : "0") +
        " | Accuracy: " +
        (accuracyElement ? accuracyElement.textContent : "100%");
    }
  }

  function startTest() {
    resetTest();

    passage = passages[
      Math.floor(Math.random() * passages.length)
    ];

    renderPassage();
    colorPassage("");

    remaining = duration;
    running = true;
    startTime = Date.now();

    typingInput.disabled = false;
    typingInput.value = "";
    typingInput.focus();

    updateStats();

    timer = setInterval(() => {
      const elapsedSeconds = Math.floor(
        (Date.now() - startTime) / 1000
      );

      remaining = Math.max(0, duration - elapsedSeconds);

      updateStats();

      if (remaining <= 0) {
        endTest();
      }
    }, 200);
  }

  typingInput.addEventListener("input", () => {
    if (!running) return;

    const typed = typingInput.value.slice(0, passage.length);

    if (typingInput.value !== typed) {
      typingInput.value = typed;
    }

    testCorrect = 0;
    testErrors = 0;

    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === passage[i]) {
        testCorrect++;
      } else {
        testErrors++;
      }
    }

    colorPassage(typed);
    updateStats();

    if (typed.length >= passage.length) {
      endTest();
    }
  });

  if (startButton) {
    startButton.addEventListener("click", startTest);
  }

  if (restartButton) {
    restartButton.addEventListener("click", startTest);
  }

  if (tryAgainButton) {
    tryAgainButton.addEventListener("click", startTest);
  }

  timerButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (running) return;

      const selectedTime = Number(button.dataset.time);

      if (![15, 30, 60].includes(selectedTime)) return;

      duration = selectedTime;
      remaining = duration;

      timerButtons.forEach(item => {
        item.classList.toggle("active", item === button);
      });

      updateStats();
    });
  });

  typingInput.disabled = true;
  updateStats();
}


/* =====================================
   SAFE PAGE INITIALIZATION
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  initLearning();
  initSpeedTest();
});
