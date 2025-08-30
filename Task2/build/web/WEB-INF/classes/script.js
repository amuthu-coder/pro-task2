let startTime, updatedTime, difference, timerInterval;
let running = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

function formatTime(ms) {
  let date = new Date(ms);
  let hrs = String(date.getUTCHours()).padStart(2, '0');
  let mins = String(date.getUTCMinutes()).padStart(2, '0');
  let secs = String(date.getUTCSeconds()).padStart(2, '0');
  let millis = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${hrs}:${mins}:${secs}.${millis}`;
}

function startTimer() {
  if (!running) {
    running = true;
    startTime = new Date().getTime() - (difference || 0);
    timerInterval = setInterval(() => {
      updatedTime = new Date().getTime();
      difference = updatedTime - startTime;
      display.textContent = formatTime(difference);
    }, 10);
  }
}

function pauseTimer() {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  display.textContent = "00:00:00.000";
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
