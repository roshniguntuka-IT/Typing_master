const textToType = document.getElementById("textToType");
const typingArea = document.getElementById("typingArea");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");
const resultBox = document.getElementById("resultBox");
const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalTime = document.getElementById("finalTime");
const restartBtn = document.getElementById("restartBtn");
const difficultyButtons =document.querySelectorAll(".difficulty-btn");
const texts = {

    easy:"Typing is a useful skill that helps us work faster and communicate better. Practice every day to improve your speed and accuracy.",
    medium:"Regular typing practice is an excellent way to boost your daily workplace productivity.By spending just 15 minutes a day, you can easily increase your overall typing speed.Avoid looking down at your fingers, as this bad habit slows down your natural momentum.Stay relaxed, focus on your screen, and your accuracy will quickly rise above 95 percent!",
    hard:"The digital landscape of 2026 demands both speed and absolute precision from modern typists.Heavy utilization of diverse punctuation—such as semi-colons; colons: and hyphens—can hinder rhythm.However, maintaining an accuracy score above 98% is vastly superior to rushing your keystrokes.Relax your wrists, breathe evenly, and watch your words-per-minute metric steadily ascend!."
};

let currentLevel = "easy";
let originalText = texts[currentLevel];
let timeLeft = 60;
let timeTaken = 0;
let timer;
let testStarted = false;
let testFinished = false;

difficultyButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (testStarted) {
            return;
        }
        difficultyButtons.forEach((btn) => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        currentLevel = button.dataset.level;
        originalText = texts[currentLevel];
        textToType.textContent = originalText;
        typingArea.value = "";
        timeLeft = 60;
        timeTaken = 0;
        timerDisplay.textContent = "60";
        wpmDisplay.textContent = "0";
        accuracyDisplay.textContent = "100";
    });
});
startBtn.addEventListener("click", () => {
    if (testStarted) {
        return;
    }
    testStarted = true;
    testFinished = false;
    typingArea.disabled = false;
    typingArea.focus();
    startBtn.disabled = true;
    timer = setInterval(() => {
        timeLeft--;
        timeTaken++;
        timerDisplay.textContent = timeLeft;
        calculateResults();
        if (timeLeft <= 0) {
            finishTest();
        }

    }, 1000);

});
function calculateResults() {
    const typedText = typingArea.value;
    let correctCharacters = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) {
            correctCharacters++;
        }
    }
    let accuracy = 100;
    if (typedText.length > 0) {
        accuracy = Math.round((correctCharacters / typedText.length) * 100
        );
    }
    accuracyDisplay.textContent = accuracy;
    const correctWords = typedText
        .trim()
        .split(/\s+/)
        .filter((word, index) => {
            if (!word) {
                return false;
            }
            const originalWords = originalText.split(/\s+/);
            return word === originalWords[index];
        }).length;
    const minutes = timeTaken / 60;
    let wpm = 0;
    if (minutes > 0) {
        wpm = Math.round(correctWords / minutes);
    }
    wpmDisplay.textContent = wpm;
}
function finishTest() {
    if (testFinished) {
        return;
    }
    testFinished = true;
    clearInterval(timer);
    typingArea.disabled = true;
    calculateResults();
    finalWpm.textContent = wpmDisplay.textContent;
    finalAccuracy.textContent = accuracyDisplay.textContent + "%";
    finalTime.textContent = timeTaken + " sec";
    resultBox.classList.add("active");
}

typingArea.addEventListener("input", () => {
    if (!testStarted || testFinished) {
        return;
    }
    calculateResults();
    if (
        typingArea.value.length >=
        originalText.length
    ) {

        finishTest();
    }
});

restartBtn.addEventListener("click", () => {

    clearInterval(timer);
    timeLeft = 60;
    timeTaken = 0;
    testStarted = false;
    testFinished = false;
    timerDisplay.textContent = "60";
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100";
    typingArea.value = "";
    typingArea.disabled = true;
    startBtn.disabled = false;
    resultBox.classList.remove("active");
    originalText = texts[currentLevel];
    textToType.textContent = originalText;
});

