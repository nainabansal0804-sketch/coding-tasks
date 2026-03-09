// Task 4: Countdown Timer Logic

const TOTAL_TIME = 60 * 60; // 1 hour in seconds
let timeRemaining = TOTAL_TIME;
let timerInterval = null;
let isRunning = false;

const timerDisplay = document.getElementById('timerDisplay');
const message = document.getElementById('message');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

function formatTime(seconds) {
  if (seconds < 0) seconds = 0; // Prevent negative countdown
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return `${mm}:${ss}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(timeRemaining);

  // Visual urgency when under 10 seconds
  if (timeRemaining <= 10 && timeRemaining > 0) {
    timerDisplay.classList.add('urgent');
    timerDisplay.classList.remove('done');
  } else if (timeRemaining === 0) {
    timerDisplay.classList.remove('urgent');
    timerDisplay.classList.add('done');
  } else {
    timerDisplay.classList.remove('urgent', 'done');
  }
}

function startTimer() {
  if (isRunning || timeRemaining <= 0) return;

  isRunning = true;
  startBtn.disabled = true;
  pauseBtn.disabled = false;

  // Clear any previous message
  message.textContent = '';
  message.classList.remove('visible');

  timerInterval = setInterval(() => {
    timeRemaining--;

    if (timeRemaining < 0) timeRemaining = 0; // Prevent negative countdown

    updateDisplay();

    if (timeRemaining === 0) {
      clearInterval(timerInterval);
      isRunning = false;
      startBtn.disabled = true;
      pauseBtn.disabled = true;

      // Show message when timer reaches zero
      message.textContent = '⏱ Time\'s Up!';
      message.classList.add('visible');
    }
  }, 1000);
}

function pauseTimer() {
  if (!isRunning) return;

  clearInterval(timerInterval);
  isRunning = false;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  timeRemaining = TOTAL_TIME;

  startBtn.disabled = false;
  pauseBtn.disabled = true;

  message.textContent = '';
  message.classList.remove('visible');

  updateDisplay();
}

// Initialize display on load
updateDisplay();
