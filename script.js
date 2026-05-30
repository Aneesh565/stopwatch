const display = document.getElementById("display");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let milliseconds = 0;
let seconds = 0;
let minutes = 0;

let timer = null;

function updateDisplay() {

  let min = minutes < 10 ? "0" + minutes : minutes;
  let sec = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

  display.innerText = `${min}:${sec}:${ms}`;
}

function startStopwatch() {

  if (timer !== null) {
    return;
  }

  timer = setInterval(() => {

    milliseconds++;

    if (milliseconds === 100) {
      milliseconds = 0;
      seconds++;
    }

    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }

    updateDisplay();

  }, 10);
}

function stopStopwatch() {
  clearInterval(timer);
  timer = null;
}

function resetStopwatch() {

  clearInterval(timer);
  timer = null;

  milliseconds = 0;
  seconds = 0;
  minutes = 0;

  updateDisplay();
}

startBtn.addEventListener("click", startStopwatch);
stopBtn.addEventListener("click", stopStopwatch);
resetBtn.addEventListener("click", resetStopwatch);